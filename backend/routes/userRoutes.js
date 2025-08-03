const express = require('express');
const router = express.Router();
const registerController = require('../controllers/registerController.js');
const {verify} = require('../Middlewares/verification.js');

router.post('/signup',verify,registerController.registerUser);
router.post('/login',registerController.loginUser);
router.post('/logout',verify,registerController.logoutUser);

module.exports = router;