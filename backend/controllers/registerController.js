const jwt = require('jsonwebtoken');

const Student = require('../models/studentModel.js');
const Faculty = require('../models/facultyModel.js');
const Admin = require('../models/adminModel.js');
const SAGACS = require('../models/SAGACS.js');
const User = require('../models/userModel.js');
const subs = [
    ["C","DS"],["P","J"],["CPP","DBMS"],["CO","OS"]
];
const registerUser = async(req,res)=>{

    try{ 
        if(!['Admin'].includes(req.user.role)) {
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }
        console.log("Entered Register USer");
        const role = req.body.role;
        const entered = req.body.fdata;
        
        let Users;
        let id=entered.id;
        console.log(1);
        if(role==="Student") {
            Users =Student;
                
        }
        else if(role==="Admin"){
            Users =Admin;
            
        } 
        else if(role==="Faculty") {
            Users=Faculty;
                
        }  else return res.status(200).json({message:"Incorrect Role"});
        console.log(2);
        console.log("e: ",entered);
        // const count = await Users.countDocuments();
        console.log(3);
        
        const newUser = await Users.create({
            ...entered,
            role:role,
            id:id,
        });
        console.log("3.5");
        const n = await User.create({
            role:role,
            id:id,
            email:entered.email,
            password:entered.password
        });
        console.log("3.7");
        if(role==="Student") {
            console.log("Subject: ",subs[newUser.year-1][0]," ",subs[newUser.year-1][1]);
            const sub1 = await SAGACS.create({id:newUser.id,sec:newUser.section,sub:subs[newUser.year-1][0]});
            const sub2 = await SAGACS.create({id:newUser.id,sec:newUser.section,sub:subs[newUser.year-1][1]});
        }
        console.log(4);
        res.status(200).json({message:""});
        console.log("leaving from registerUser");
    }
    catch(e){
        res.status(400).json({errors:e.errors});
        console.log("error at registerUser in registerController.js ",e);
    }
}
const loginUser = async(req,res)=>{
    try{
        
        
        // let User;
        // let id;
        
        // if(role==="Student") {
        //     User =Student;
        //     id=entered.Student_id;
        // }
        // else if(role==="Admin"){
        //     User =Admin;
        //     id=entered.Admin_id;
        // } 
        // else if(role==="Faculty") {
        //     User=Faculty;
        //     id=entered.Faculty_id;
        // }else res.status(200).json({message:"Incorrect Role"});
        // console.log("R: ",req.body)
        const exist = await User.findOne({id:req.body.fdata.id});
        
        if(!exist) return res.status(403).json({message:"Incorrect Id"});
        console.log(1);
        if(req.body.fdata.lpassword!==exist.password) return res.status(403).json({message:"Incorrect Id/PassWord"});
        console.log(2);
        const payload = {
            id:exist.id,
            role:exist.role,
        }
        const token = jwt.sign(payload,process.env.JWT_SCERETKEY_1);
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            sameSite:"Lax",
            path:"/",
            expires: new Date(Date.now() + 1000 * 60 * 60), 
        });
        // if(role==="Admin"){
        //     const admins = ['ad1','ad2','ad3','ad4','ad5','ad6','ad7'];
        //     if(admins.includes(id)) return res.status(200).json({message:""});
        //     return res.status(200).json({message:`Admin with Entered Id Does Not Exist`});
        // } 
        // // const spId = `${role}_id`;
        // const exists = await User.findOne({[spId]:id});
        // if(!exists) return res.status(200).json({message:`${role} with Entered Id Does Not Exist`});
        const decoded = jwt.verify(token,process.env.JWT_SCERETKEY_1);
        // console.log("P: ",decoded);
        res.status(200).json({message:"",id:decoded.id,role:decoded.role});
       
    }catch(e){
        console.log("SH: ",e);
        return res.status(400).json({message:`Error In LoginUser at registerController${e}`});
    }
}

const logoutUser = async(req,res)=>{
    try{
        if(!['Admin','Student','Faculty'].includes(req.user.role)) {
            return res.status(403).json({message:"Access Denied"});
        }
        res.clearCookie("token",{
            httpOnly:true,
            secure:false,
            sameSite:"Lax",
            path:"/",
        });
        res.status(200).json({message:""});
    }
    catch(e) {
        res.status(400).json({message:e});
    }
}

module.exports = {registerUser,loginUser,logoutUser};