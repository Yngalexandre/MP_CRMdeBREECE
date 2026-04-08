//car bcp de fct comme delete, update, getOne, getAll etc.

const UserModel = require('../models/user.model'); // Importation du modèle utilisateur
const ObjectId = require('mongoose').Types.ObjectId; // Importation de ObjectId pour vérifier les IDs


//req = request, res = response = ce qui est envoyé au client
//nom de fct = getAllUsers
module.exports.getAllUsers = async (req, res) => {
    const users = await UserModel.find().select('-password'); // Récupérer tous les utilisateurs sauf le mot de passe
    res.status(200).json(users); // Envoi de la liste des utilisateurs 
}


//req.params = url | req.body= données envoyées par le client
module.exports.userInfo = async (req, res) => {
    console.log(req.params);
    if (!ObjectId.isValid(req.params.id))
        return res.status(400).send('ID inconnu : ' + req.params.id);

    try {
        const user = await UserModel.findById(req.params.id).select('-password'); // Récupérer un utilisateur par ID, sans le mot de passe
        if (user) res.status(200).json(user);
        else res.status(404).send('Utilisateur non trouvé');

    } catch (err) {
        res.status(500).send('Erreur serveur : ' + err.message);
    }
};


module.exports.updateUser = async (req, res) => {   
    if (!ObjectId.isValid(req.params.id))
        return res.status(400).send('ID inconnu : ' + req.params.id);

    try {
        const docs = await UserModel.findOneAndUpdate(
            { _id: req.params.id },
            { $set: { bio: req.body.bio } },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );
        res.status(200).json(docs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


module.exports.deleteUser = async (req, res) => {
    if (!ObjectId.isValid(req.params.id))
        return res.status(400).send('ID inconnu : ' + req.params.id);

    try {
        await UserModel.deleteOne({ _id: req.params.id });
        res.status(200).send('Utilisateur supprimé :' + req.params.id);
    } catch (err) {
        res.status(500).send('Erreur serveur : ' + err.message);
    }   
}


module.exports.follow = async (req, res) => {
    if (!ObjectId.isValid(req.params.id) || !ObjectId.isValid(req.body.idToFollow))
        return res.status(400).send('ID inconnu : ' + req.params.id);

    try {
        //PARAMS = DANS L'URL (ex: api/user/:id = l'id récupérée dans l'url)
        //BODY = DONNÉES ENVOYÉES PAR LE CLIENT (dans la partie body (postman)) (ex: idToFollow = l'id de la personne à suivre envoyée dans le body)

        // Ajouter l'ID de l'utilisateur à suivre dans le tableau "following" de l'utilisateur actuel
        await UserModel.findByIdAndUpdate(
           req.params.id,
           { $addToSet: { following: req.body.idToFollow } },
           { new: true, upsert: true }
        );

        // Ajouter l'ID de l'utilisateur actuel dans le tableau "followers" de l'utilisateur à suivre
        await UserModel.findByIdAndUpdate(
            req.body.idToFollow,
            { $addToSet: { followers: req.params.id } }, // Utilisation de $addToSet pour éviter les doublons
            { new: true, upsert: true }
        );

        res.status(200).json({ message: 'Utilisateur suivi !' });

    } catch (err) {
        res.status(500).send('Erreur serveur : ' + err.message);
    }   
}

module.exports.unfollow = async (req, res) => {
    if (!ObjectId.isValid(req.params.id) || !ObjectId.isValid(req.body.idToUnfollow))
        return res.status(400).send('ID inconnu : ' + req.params.id);   

    try {
        
        // Retirer l'ID de l'utilisateur à ne plus suivre du tableau "following" de l'utilisateur actuel
        await UserModel.findByIdAndUpdate(
           req.params.id,
           { $pull: { following: req.body.idToUnfollow } },
           { new: true, upsert: true }
        );

        // Retirer l'ID de l'utilisateur actuel du tableau "followers" de l'utilisateur à ne plus suivre
        await UserModel.findByIdAndUpdate(
            req.body.idToUnfollow,
            { $pull: { followers: req.params.id } }, // Utilisation de $pull pour retirer l'ID
            { new: true, upsert: true }
        );

        res.status(200).json({ message: 'Utilisateur non suivi !' });
   
    } catch (err) {
        res.status(500).send('Erreur serveur : ' + err.message);
    }   
}