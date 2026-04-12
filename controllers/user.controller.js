const UserModel = require('../models/user.model');
const ObjectId = require('mongoose').Types.ObjectId;

// Récupérer tous les utilisateurs (pour admin ou debug)
module.exports.getAllUsers = async (req, res) => {
    try {
        const users = await UserModel.find().select('-password');
        res.status(200).json(users);
    } catch (err) {
        res.status(500).send('Erreur serveur : ' + err.message);
    }
}

// Récupérer les infos d'un utilisateur précis
module.exports.userInfo = async (req, res) => {
    if (!ObjectId.isValid(req.params.id))
        return res.status(400).send('ID inconnu : ' + req.params.id);

    try {
        const user = await UserModel.findById(req.params.id).select('-password');
        if (user) res.status(200).json(user);
        else res.status(404).send('Utilisateur non trouvé');
    } catch (err) {
        res.status(500).send('Erreur serveur : ' + err.message);
    }
};

// Mettre à jour les infos utilisateur (exemple: pseudo ou photo)
module.exports.updateUser = async (req, res) => {   
    if (!ObjectId.isValid(req.params.id))
        return res.status(400).send('ID inconnu : ' + req.params.id);

    try {
        const docs = await UserModel.findOneAndUpdate(
            { _id: req.params.id },
            { $set: { pseudo: req.body.pseudo, picture: req.body.picture } },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );
        res.status(200).json(docs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

// Supprimer un utilisateur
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