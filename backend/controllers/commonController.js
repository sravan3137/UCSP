const SAGACS = require('../models/SAGACS.js');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel.js');
const Student = require('../models/studentModel.js');
const Faculty = require('../models/facultyModel.js');
const Admin = require('../models/adminModel.js');

const fetchDB = async(req,res)=>{
    try{
        if(!['Admin','Student','Faculty'].includes(req.user.role)) {
            return res.status(403).json({message:"Access Denied"});
        }
        const {queryInp,selectInp} = req.body;
        const result = await SAGACS.find(queryInp,selectInp);
        res.status(200).json(result);
    }catch(e) {
        res.status(400).json({message:`Error at commonController fetchDB ${e}`});
    }
} 
const getFile = async(req,res)=>{
    try{
        if(!['Admin','Student','Faculty'].includes(req.user.role)) {
            return res.status(403).json({message:"Access Denied"});
        }
        const {Student_id,sub,no}=req.params;
        const res = await SAGACS.findOne(
            {Student_id,sub}
            
        );
        const assignments = res.Assignments;
        let file;
        for(let i=0;i<assignments.length;i++) {
            if(assignments[i].no===no) {
                file = assignments[i].asnm;
                break;
            }
        }
        res.set({
            'Content-Type':file.contentType,
            'Content-Disposition':'inline; filename="${file.filename}" '
        });
        res.send(file.data);
    }catch(e) {
        console.log(`Error at commonController ${e}`);
        res.end();
    }
}
const getJwt = async(req,res)=>{
    try{
        console.log(1);
        const token = req.cookies.token;
        if(!token) return res.status(403).json({message:"No Token Sent"});
        console.log(2);
        const decoded = jwt.verify(token,process.env.JWT_SCERETKEY_1);
        console.log(3);
        res.status(200).json({message:"",info:decoded});
    }catch(e){
        console.log(e);
        res.status(400).json({message:`Error at commonController,getJwt: ${e}`});
    }
}
const getUserDet = async(req,res)=>{
    try{
        if(!['Student','Faculty','Admin'].includes(req.user.role)) {
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }
        console.log("R: ",req.body);
        const id = req.body.id;
        const getRole = await User.findOne({"id":id},{"role":1});
        const models = {
            Student,
            Faculty,
            Admin
        }
        const role = getRole.role;
        console.log("Role: ",role);
        if(!role || !models[role]) return res.status(400).json({message:"Invalid role or role model not found"});
        
        const SFA= models[role];
        const det = await SFA.findOne({"id":id},
            {
                "name":1,
                "email":1,
                "phno":1,
                "role":1 
            });

        if(det) {
            res.status(200).json({det,message:"Got Details SuccessFully"});
        }else res.status(200).json({message:"NO details Found"});
          
        


    }catch(e){
        res.status(400).json({message:`Error At getUserDet,commonController.js: ${e}`});
    }
}
module.exports = {fetchDB,getFile,getJwt,getUserDet};