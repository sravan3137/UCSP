const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController.js');
const {verify} = require('../Middlewares/verification.js');

router.post("/reqBP",verify,serviceController.reqBP);
router.post("/reqL",verify,serviceController.reqL);
router.get("/getL",verify,serviceController.getL);
router.get("/getRequests",verify,serviceController.getRequests);
router.post("/getReq",verify,serviceController.getReq);
router.post("/reqAction",verify,serviceController.reqAction);
router.get("/getBP",verify,serviceController.getBP);

module.exports= router;