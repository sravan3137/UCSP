const Classes = require('../models/classes.js');

const addClass = async(req,res)=>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        const data = req.body;
        console.log(data);
        const clas = await Classes.create(data);
        res.status(200).json({message:"Class Added Successfully"});
    }
    catch(e) {
        if(e.code===11000) {
            return res.status(200).json({ message: "Faculty is Already Assigned for the above Section" });
        }
        console.log("ERROR at classesController: ",e);
        return res.status(400).json({message:"No such Subject exists"});
        
    }
}
const prevClasses = async(req,res)=>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        // console.log("hi");
        const id = req.body.id;
        const classes = await Classes.find({id:id});
        console.log("Classes: ",classes);
        res.status(200).json(classes);
        
    }
    catch(e) {
        res.status(400).json({message:e});
        console.log("Error at prevClasses in classesController.js ",e);
    }
}
const removeClass = async(req,res) =>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        const removeClass = req.body;
        const deleted = await Classes.deleteOne(removeClass);
        return res.status(200).json({message:"Removed Clss Successfully"});
    }catch(e){
        return res.status(400).json({message:"Error at RemoveClass in clssesController.js",e});
        console.log("Err classesController: ",e);
    }
}
module.exports = {addClass,prevClasses,removeClass};