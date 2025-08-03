const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignmentController.js');
const upload = require('../upload.js');
const {verify} = require('../Middlewares/verification.js');
 
router.post('/uploadAssignment',verify,upload.single("asnm"),assignmentController.uploadAssignment);
router.post('/submitAssignment',verify,upload.single("subm"),assignmentController.submitAssignment);
router.post('/prevAssignments',verify,assignmentController.prevAssignments);
router.post('/removeAssignment',verify,assignmentController.removeAssignment);
module.exports = router;