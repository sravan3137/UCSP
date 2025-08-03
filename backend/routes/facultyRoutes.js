const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController.js');
const {verify} = require('../Middlewares/verification.js');

router.post('/getAttendance',verify,facultyController.getAttendance);
router.post('/postAttendance',verify,facultyController.postAttendance);
router.post('/postGrades',verify,facultyController.postGrades);
module.exports = router;