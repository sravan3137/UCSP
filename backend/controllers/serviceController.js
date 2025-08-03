const Student = require('../models/studentModel.js');
const Services = require('../models/servicesModel.js');

const reqBP = async(req,res)=>{
    try{
        if(!'Student'===req.user.role) {
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }
        const id = req.user.id;
        const inp = req.body;
        console.log("I: ",inp );
        inp.appliedOn = Date.now();
        const sInp = {
            "id":id,
            "reqType":"busspass",
            "appliedOn":inp.appliedOn,
        };
        console.log(1);
        await Student.updateOne({id},{
            $push:{
                "services.busspass":inp
            }
        });
        const serv = new Services(sInp);
        await serv.save();
        // const student = await Student.findOne({"id":id});
        // console.log(2);
        // student.services.busspass.push(inp);
        // console.log(3);
        // await student.save();
        // console.log(4);
        res.status(200).json(inp);
        console.log(5);
    }catch(e){
        console.log(e);
        res.status(400).json({message:`Error occured at reqBP,serviceController ${e}`});
    }
}
const reqL = async(req,res)=>{
    try{
        if(!'Student'===req.user.role) {
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }
        const id = req.user.id;
        const inp = req.body;
        inp.appliedOn = Date.now();
        
        const sInp = {
            "id":id,
            "reqType":"leaves",
            "appliedOn":inp.appliedOn,
            
        };
        await Student.updateOne({id},{
            $push:{
                "services.leaves":inp
            }
        });
        const serv = new Services(sInp);
        await serv.save();
        // const student = await Student.findOne({"id":id});
        // student.services.ls.push(inp);
        // await student.save();
        res.status(200).json(inp);
    }catch(e){
        res.status(400).json({message:`Error occured at reqL,serviceController ${e}`});
    }
}
const getBP = async(req,res)=>{
    try{
        if(!'Student'===req.user.role) {
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }
        console.log(1);
        const id = req.user.id;

        const student = await Student.findOne({"id":id},{"services.busspass":1});
        console.log("S: ",student);
        res.status(200).json(student.services.busspass);
        
    }catch(e){
        res.status(400).json({message:`Error occured at getBP,serviceController ${e}`});
    }
}
const getL = async(req,res)=>{
    try{
        if(!'Student'===req.user.role) {
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }
        const id = req.user.id;
        const student = await Student.findOne({"id":id},{"services.leaves":1});
        
        res.status(200).json(student.services.leaves);
    }catch(e){
        res.status(400).json({message:`Error occured at getL,serviceController ${e}`});
    }
}

const getRequests = async(req,res)=>{
    try{
        if(!'Admin'===req.user.role) {
            console.log("Access Denied at getRequests ,serviceController ",req.user.role);
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }console.log("ppp");
        const requests = await Services.find({status:"Waiting"});
        console.log(requests);
        res.status(200).json(requests);
    }catch(e){
        res.status(400).json({message:`Error occured at getRequests,serviceController ${e}`});
    }
}

const getReq = async(req,res)=>{
    try{
        if(!'Admin'===req.user.role) return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        const inp = req.body.r;
        const x=`services.${inp.reqType}.appliedOn`;
        const y=`services.${inp.reqType}`;
        console.log("INP: ",inp);
        // console.log("I: ",req.user.id);
        // console.log("Role: ",req.user.role);
        const queryInp = {
            "id":inp.id,
            [`${x}`]:inp.appliedOn,
        };
        const selectInp = {
            id:1,
            [`${y}`]:1,
        }
        const data = await Student.findOne(queryInp,selectInp);
        res.status(200).json(data);
    }catch(e){
        res.status(400).json({message:`Error occured at getReq,serviceController ${e}`});
    }
}
const reqAction = async(req,res)=>{
    try{
        if(!'Admin'===req.user.role) return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        const inp = req.body.r;
        // inp.id=req.user.id;
        const action = req.body.action;
        // const x=`services.${inp.reqType}.appliedOn`;
        // const queryInp = {
        //     "id":inp.id,
        //     [x]:inp.appliedOn,
        // };
        await Services.updateOne(inp,{$set:{"status":action}});
        // await Student.updateOne(queryInp,{$set:{"status":}}) 


        const x = `services.${inp.reqType}`;

        const result = await Student.updateOne(
            {
                id: inp.id,
                [`${x}.appliedOn`]: inp.appliedOn,
            },
            {
                $set: {
                    [`${x}.$[elem].status`]: action,
                },
            },
            {
                arrayFilters: [{ "elem.appliedOn": inp.appliedOn }],
            }
        );
        res.status(200).json({});

    }catch(e){
        res.status(400).json({message:`Error occured at reqAction,serviceController ${e}`});
    }
}
module.exports={reqL,getL,reqBP,getBP,getRequests,getReq,reqAction};