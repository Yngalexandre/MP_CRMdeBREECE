const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model.js'); 

// sans next, le middleware ne passe pas la main au suivant
//vérifier l'authenticité du jwt et récupérer l'utilisateur associé après le décodage du token
module.exports.checkUser = (req, res, next) => {

    const token = req.cookies.jwt; // Récupération du token JWT depuis les cookies

    if (token) {
        //(nom, secret, fct callback)
        jwt.verify(token, process.env.TOKEN_SECRET, async (err, decodedToken) => {
            if (err) {
                res.locals.user = null; // Pas d'utilisateur connecté
                res.cookie('jwt', '', { maxAge: 1 }); // Effacer le cookie en le remplaçant par une valeur vide
                next(); //executer la suite du code
            } else {
                let user = await UserModel.findById(decodedToken.id); 
                if (user) {
                    res.locals.user = user; 
                    console.log("Utilisateur connecté identifié : " + user.email);
                } else {
                    res.locals.user = null;
                }
                next();
            }
        });
    } else {
        res.locals.user = null;
        next();
    }
}

// Middleware pour protéger les routes nécessitant une authentification
module.exports.requireAuth = (req, res, next) => {
    const token = req.cookies.jwt; 

    if (token) {
        jwt.verify(token, process.env.TOKEN_SECRET, (err, decodedToken) => {
            if (err) {
                console.log(err);
                res.status(200).send('No token');
            } else {
                next();
            }
        });
    } else {
        console.log('No token found');
        res.status(200).send('No token');
    }           
}