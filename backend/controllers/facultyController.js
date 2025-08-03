const SAGACS = require('../models/SAGACS.js');

const getAttendance = async(req,res)=>{
    try{
        if(!['Student','Faculty'].includes(req.user.role)) {
            return res.status(403).json({message:`Access Denied! current Role: ${req.user.role}`});
        }
        const {queryInp,selectInp} = req.body;
        
        console.log(queryInp);
        const result = await SAGACS.find(
            queryInp,
            selectInp
        );
        console.log(result);
        res.status(200).json(result);

    }catch(e) {
        res.status(400).json({message:`Error at getAttendance in facultyController: ${e}`});
        console.log("Error at getAttendance in facultyController: ",e);
    }
    
}

const postAttendance = async(req,res)=>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        const data = req.body.workingData.current;
        console.log(typeof data);
        console.log(data);
        const updatePromises = data.map(d =>SAGACS.updateMany(
            {id:d.id,sub:d.sub,sec:d.sec},
            
            {$inc :{totalClasses: 1,attendedClasses:d.check}}
        ));
        await Promise.all(updatePromises);
        res.status(200).json({message:"Attendance Updated Successfully"});
    }catch(e){
        res.status(400).json({message:`Attendance update failed due to ${e}`});
        console.log(`Attendance update failed due to ${e}`);
    }
}

const postGrades = async(req,res)=>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        const data = req.body.workingData.current;
        console.log(typeof data);
        console.log(data);
        const updatePromises = data.map(d =>SAGACS.updateMany(
            {id:d.id,sub:d.sub,sec:d.sec},
            
            {$set :{Grade: d.grade}}
        ));
        await Promise.all(updatePromises);
        res.status(200).json({message:"Grades Updated Successfully"});
    }catch(e){
        res.status(400).json({message:`Grades update failed due to ${e}`});
        console.log(`Grades update failed due to ${e}`);
    }
}

module.exports = {getAttendance,postAttendance,postGrades};