const router = require('express').Router();
const contactController = require('../controllers/contact.controller.js');
const { requireAuth } = require('../middleware/auth.middleware.js');

// On récupère tous les contacts de l'utilisateur connecté automatiquement
// Plus besoin de passer l'ID dans l'URL !
router.get('/', requireAuth, contactController.readContacts);

// Ajout d'un contact
router.post('/', requireAuth, contactController.createContact);

// Mise à jour d'un contact
router.put('/:id', requireAuth, contactController.updateContact);

// Suppression d'un contact
router.delete('/:id', requireAuth, contactController.deleteContact);

module.exports = router;
