const UserModel = require('../models/user.model'); // Importation du modèle utilisateur
const jwt = require('jsonwebtoken'); // Importation de jsonwebtoken pour la gestion des tokens
const { signUpErrors, signInErrors} = require('../utils/errors.utils'); // Importation de la fonction de gestion des erreurs
const { OAuth2Client } = require('google-auth-library');
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');
const sgMail = require('@sendgrid/mail');



const createToken = (id) => {
    return jwt.sign({ id }, process.env.TOKEN_SECRET, {
        expiresIn: "3d" // Le token expirera dans 3 jours
    });
}


//Request , Response, async qui se lance en meme temps que le reste pas un par un 
module.exports.signUp = async (req, res) => {

    console.log(req.body); 

    const { pseudo, email, password } = req.body

    try {
        const user = await UserModel.create({
            pseudo, email, password
        });
        res.status(201).json({user: user._id}); // Envoi de l'ID de l'utilisateur créé
    } catch (err) {
        const errors = signUpErrors(err); // Afficher le type d'erreur à l'utilisateur
        res.status(200).send({errors}); // Renvoie le message d'erreur
    }
}


module.exports.signIn = async (req, res) => {

    const { email, password } = req.body;

    try{
        const user = await UserModel.login(email, password);
        //Génération du token
        const token = createToken(user._id);
        // (nom du cookie, valeur, options)
        res.cookie('jwt', token, { 
            httpOnly: true, 
            maxAge: 3 * 24 * 60 * 60 * 1000,
            path: '/'
        }); 
        res.status(200).json({ user: user._id });

    } catch(err){
        const errors = signInErrors(err);
        res.status(200).json({ errors });
    }
}

// Déconnexion complète et forcée
module.exports.logout = (req, res) => {
    res.clearCookie('jwt', { path: '/' });
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate'); // Empêche le navigateur de garder la session en mémoire
    res.status(200).json({ message: 'Déconnexion réussie' });
}

// ============== GOOGLE AUTH ==============
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

module.exports.googleAuth = async (req, res) => {
    const { token } = req.body;
    try {
        // Obtenir les infos du compte Google via le token
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const { email, name, sub, picture } = ticket.getPayload();
        console.log("Tentative de connexion Google par : " + email);
        
        // Restriction au domaine .jeece.fr
        if (!email.endsWith('@jeece.fr')) {
            console.log("Accès refusé : domaine incorrect");
            return res.status(403).json({ errors: { email: 'Accès réservé aux membres de la JEECE (@jeece.fr)', password: '' } });
        }

        // 1. Chercher si l'utilisateur existe déjà
        let user = await UserModel.findOne({ email });

        if (!user) {
            // S'il n'existe pas, on le crée (sans mot de passe)
            user = await UserModel.create({
                pseudo: name.replace(/\s+/g, '').toLowerCase() + Math.floor(Math.random() * 1000), 
                email,
                googleId: sub,
                picture
            });
        }

        // On le connecte (on génère le JWT commun)
        const jwtToken = createToken(user._id);
        res.cookie('jwt', jwtToken, { 
            httpOnly: true, 
            maxAge: 3 * 24 * 60 * 60 * 1000,
            path: '/'
        });
        res.status(200).json({ user: user._id });

    } catch (err) {
        console.error(err);
        res.status(401).json({ errors: { email: 'Erreur Google Auth', password: '' } });
    }
}

// ============== MOT DE PASSE OUBLIÉ (SENDGRID) ==============
module.exports.forgotPassword = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(200).json({ message: "Si l'email existe, un lien a été envoyé." });
        }

        // Créer un token temporaire (1h)
        const resetToken = jwt.sign({ id: user._id }, process.env.TOKEN_SECRET, { expiresIn: "1h" });
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = Date.now() + 3600000; 
        await user.save();

        const resetUrl = `${req.get('origin')}/reset-password/${resetToken}`;

        if (process.env.SENDGRID_API_KEY) {
            sgMail.setApiKey(process.env.SENDGRID_API_KEY);
            const msg = {
                to: user.email,
                from: process.env.EMAIL_FROM, // Doit être validé dans SendGrid
                subject: 'Réinitialisation de votre mot de passe (CRM Breece)',
                text: `Cliquez sur le lien suivant pour réinitialiser : ${resetUrl} \n\n Ce lien expire dans 1 heure.`,
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                        <h2 style="color: #2ecc71;">BREECE Shark CRM</h2>
                        <p>Bonjour,</p>
                        <p>Vous avez demandé la réinitialisation de votre mot de passe. Cliquez sur le bouton ci-dessous pour continuer :</p>
                        <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background-color: #2ecc71; color: white; text-decoration: none; border-radius: 5px; margin-top: 10px;">Réinitialiser mon mot de passe</a>
                        <p style="margin-top: 20px; font-size: 12px; color: #777;">Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet email.</p>
                    </div>
                `,
            };
            await sgMail.send(msg);
            console.log(`Email SendGrid envoyé à ${email}`);
            return res.status(200).json({ message: "Lien de réinitialisation envoyé par email." });
        } else {
            // Fallback Simulation si pas de clé API
            console.log(`[SIMULATION] Lien reset : ${resetUrl}`);
            return res.status(200).json({ message: "Lien généré (simulé en console car clé API manquante)." });
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de l'envoi de l'email." });
    }
}

module.exports.resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;

    try {
        // Trouver l'utilisateur avec ce token précis, et s'assurer que le token n'a pas expiré
        const user = await UserModel.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ message: "Le lien de réinitialisation est invalide ou a expiré." });
        }

        // Attribuer le nouveau mot de passe (le hashage est géré automatiquement par le middleware 'pre-save' du UserModel)
        user.password = newPassword;
        
        // Effacer le token et sa date d'expiration pour qu'il soit à usage unique
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        res.status(200).json({ message: "Votre mot de passe a été réinitialisé avec succès. Vous pouvez vous connecter." });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Erreur lors de la réinitialisation du mot de passe." });
    }
}


