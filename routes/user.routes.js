const router = require('express').Router();
const authController = require('../controllers/auth.controller.js');
const userController = require('../controllers/user.controller.js');

// AUTH ROUTES
router.post("/register", authController.signUp);  
router.post("/login", authController.signIn); 
router.get("/logout", authController.logout);
router.post("/google-auth", authController.googleAuth);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);

// USER ROUTES
router.get('/', userController.getAllUsers); 
router.get('/:id', userController.userInfo); 
router.put('/:id', userController.updateUser); 
router.delete('/:id', userController.deleteUser); 

module.exports = router;