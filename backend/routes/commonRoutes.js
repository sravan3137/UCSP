const express = require('express');
const router = express.Router();
const commonController = require('../controllers/commonController.js');
const {verify} = require('../Middlewares/verification.js');

router.post('/get',verify,commonController.fetchDB);
router.get('/getFile/:Student_id/:sub/:no',verify,commonController.getFile);
router.get('/jwt',verify,commonController.getJwt);
router.post('/userDet',verify,commonController.getUserDet);

module.exports=router;