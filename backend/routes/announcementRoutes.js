const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcementController.js');
const {verify} = require('../Middlewares/verification.js');

router.post('/makeAnnouncement',verify,announcementController.makeAnnouncement);
router.post('/getAnnouncements',verify,announcementController.getAnnouncements);
module.exports = router;