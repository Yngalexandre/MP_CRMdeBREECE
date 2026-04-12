const ContactModel = require('../models/contact.model.js');
const ObjectID = require('mongoose').Types.ObjectId;

// CRM COLLABORATIF : Lire TOUS les contacts de la base de données
module.exports.readContacts = async (req, res) => {
    try {
        // On ne filtre plus par userId car tous les membres partagent la même liste
        const docs = await ContactModel.find().sort({ lastname: 1 }); // Tri alphabétique par défaut
        res.status(200).send(docs);
    } catch (err) {
        console.log('Error to get data : ' + err);
        res.status(500).send(err);
    }
}

// Créer un nouveau contact (Accessible à tous les membres connectés)
module.exports.createContact = async (req, res) => {
    // res.locals.user._id est maintenant disponible pour TOUTES les méthodes grâce au changement dans server.js
    const userId = res.locals.user ? res.locals.user._id : "Inconnu";
    
    const { lastname, firstname, email, phone, company, jobTitle, meetLocation, meetDate, socialLink, category, notes, status } = req.body;

    try {
        const contact = await ContactModel.create({
            userId, // On garde trace de qui l'a créé, mais tout le monde le verra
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
        console.log(`Nouveau contact [${contact.lastname}] ajouté par : ${userId}`);
        return res.status(201).json(contact);
    } catch (err) {
        console.log("Erreur création contact : " + err);
        return res.status(400).send(err);
    }
}

// Mettre à jour un contact (Tout membre connecté peut modifier)
module.exports.updateContact = async (req, res) => {
    if (!ObjectID.isValid(req.params.id))
        return res.status(400).send('ID unknown : ' + req.params.id);

    try {
        const updatedContact = await ContactModel.findOneAndUpdate(
            { _id: req.params.id }, // On ne restreint plus à l'userId du créateur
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
            { new: true }
        );
        
        if (!updatedContact) return res.status(404).send("Contact not found");
        return res.status(200).send(updatedContact);
    } catch (err) {
        return res.status(500).send({ message: err });
    }
}

// Supprimer un contact (Tout membre connecté peut supprimer)
module.exports.deleteContact = async (req, res) => {
    if (!ObjectID.isValid(req.params.id))
        return res.status(400).send('ID unknown : ' + req.params.id);

    try {
        const deletedContact = await ContactModel.findOneAndDelete({
            _id: req.params.id
            // Plus de restriction userId ici pour le mode collaboratif
        });

        if (!deletedContact) return res.status(404).send("Contact not found");
        
        res.status(200).json({ message: "Successfully deleted.", id: deletedContact._id });
    } catch (err) {
        return res.status(500).send({ message: err });
    }
}
