const router = require('express').Router();
const authController = require('../controllers/auth.controller.js');
const userController = require('../controllers/user.controller.js');
const { requireAuth } = require('../middleware/auth.middleware.js');

// AUTH ROUTES
router.get("/jwtid", requireAuth, (req, res) => {
    res.status(200).send(res.locals.user._id.toString());
});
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