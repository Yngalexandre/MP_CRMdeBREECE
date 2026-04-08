const ContactModel = require('../models/contact.model.js');
const ObjectID = require('mongoose').Types.ObjectId;

// Lire tous les contacts d'un utilisateur
module.exports.readContacts = async (req, res) => {
    const userId = req.params.id;

    if (!ObjectID.isValid(userId))
        return res.status(400).send('ID unknown : ' + userId);

    try {
        // Mongoose 8: Pas de callback, on utilise await
        const docs = await ContactModel.find({ userId: userId }).sort({ createdAt: -1 });
        res.status(200).send(docs);
    } catch (err) {
        console.log('Error to get data : ' + err);
        res.status(500).send(err);
    }
}

// Créer un nouveau contact
module.exports.createContact = async (req, res) => {
    const { userId, lastname, firstname, email, phone, company, jobTitle, meetLocation, meetDate, socialLink, category, notes, status } = req.body;

    try {
        const contact = await ContactModel.create({
            userId,
            lastname,
            firstname,
            email,
            phone,
            company,
            jobTitle,
            meetLocation,
            meetDate,
            socialLink,
            category,
            notes,
            status
        });
        console.log("Nouveau contact créé : " + contact._id);
        return res.status(201).json(contact);
    } catch (err) {
        console.log("Erreur création contact : " + err);
        return res.status(400).send(err);
    }
}

// Mettre à jour un contact
module.exports.updateContact = async (req, res) => {
    if (!ObjectID.isValid(req.params.id))
        return res.status(400).send('ID unknown : ' + req.params.id);

    try {
        const updatedContact = await ContactModel.findByIdAndUpdate(
            req.params.id,
            {
                $set: {
                    lastname: req.body.lastname,
                    firstname: req.body.firstname,
                    email: req.body.email,
                    phone: req.body.phone,
                    company: req.body.company,
                    jobTitle: req.body.jobTitle,
                    meetLocation: req.body.meetLocation,
                    meetDate: req.body.meetDate,
                    socialLink: req.body.socialLink,
                    category: req.body.category,
                    notes: req.body.notes,
                    status: req.body.status
                }
            },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );
        return res.status(200).send(updatedContact);
    } catch (err) {
        console.log("Erreur update contact : " + err);
        return res.status(500).send({ message: err });
    }
}

// Supprimer un contact
module.exports.deleteContact = async (req, res) => {
    if (!ObjectID.isValid(req.params.id))
        return res.status(400).send('ID unknown : ' + req.params.id);

    try {
        const deletedContact = await ContactModel.findByIdAndDelete(req.params.id);
        if (!deletedContact) return res.status(404).send("Contact not found");
        
        console.log("Contact supprimé : " + req.params.id);
        res.status(200).json({ message: "Successfully deleted.", id: deletedContact._id });
    } catch (err) {
        console.log("Erreur delete contact : " + err);
        return res.status(500).send({ message: err });
    }
}
