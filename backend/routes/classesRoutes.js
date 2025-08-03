const express = require('express');
const router = express.Router();
const {verify} = require('../Middlewares/verification.js');
const classesController = require('../controllers/classesController.js');

router.post('/addClass',verify,classesController.addClass);
router.post('/prev',verify,classesController.prevClasses);
router.post('/removeClass',verify,classesController.removeClass);
module.exports = router;