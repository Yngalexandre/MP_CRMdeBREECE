const router = require('express').Router();
const authController = require('../controllers/auth.controller.js'); // Importation du contrôleur d'authentification
const userController = require('../controllers/user.controller.js'); // Importation du contrôleur utilisateur

//AJOUT avec POST en passant par la fct signup de authController
//http://localhost:5000/api/user/register
router.post("/register", authController.signUp);  
router.post("/login", authController.signIn); 
router.get("/logout", authController.logout);

// Nouveaux endpoints pour respecter le cahier des charges
router.post("/google-auth", authController.googleAuth);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);

// chemin jusqu'au '/' = http://localhost:5000/api/user/
router.get('/', userController.getAllUsers); // Récupérer tous les utilisateurs
router.get('/:id', userController.userInfo); // Récupérer les informations d'un utilisateur par ID
router.put('/:id', userController.updateUser); // Mettre à jour un utilisateur par ID TJ PUT 
router.delete('/:id', userController.deleteUser); // Supprimer un utilisateur par ID
//patch pour les mises à jour partielles et put pour les mises à jour complètes de tout 
router.patch('/follow/:id', userController.follow); // Suivre un utilisateur 
router.patch('/unfollow/:id', userController.unfollow); // Ne plus suivre un utilisateur

module.exports = router; // Exportation du routeur pour l'utiliser dans server.js