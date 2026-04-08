const router = require('express').Router();
const contactController = require('../controllers/contact.controller.js');
const { requireAuth } = require('../middleware/auth.middleware.js');

// On récupère tous les contacts d'un utilisateur donné (sécurisé)
router.get('/:id', requireAuth, contactController.readContacts);

// Ajout d'un contact (sécurisé)
router.post('/', requireAuth, contactController.createContact);

// Mise à jour d'un contact (sécurisé)
router.put('/:id', requireAuth, contactController.updateContact);

// Suppression d'un contact (sécurisé)
router.delete('/:id', requireAuth, contactController.deleteContact);

module.exports = router;
