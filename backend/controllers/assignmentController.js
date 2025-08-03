const SAGACS = require('../models/SAGACS.js');
 
const uploadAssignment = async(req,res)=>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        // queryInp ={
//          sub:
        // sec:
        // }
        // selectInp={
        // Assignments:1
        // }
        const queryIn = req.body.queryInp;
        const queryInp = JSON.parse(queryIn);
        console.log(queryInp);
        const file ={
            data:req.file.buffer,
            contentType:req.file.mimetype,
            filename:req.file.originalname
        };
        const students = await SAGACS.find(queryInp);
        console.log("stu: ",students);
        if(!students || students.length===0) return res.status(400).json({message:"No Students In This Class"});
        const no = students[0].Assignments.length+1;
        students.forEach(s=>{
            s.Assignments.push(
                {
                    no,
                    asnm: file,
                    subm: null
                }
            );
        });
        await Promise.all(students.map(s=>s.save()));
        res.status(200).json({message:"Assignment Added Successfully"});
    }catch(e) {
        res.status(400).json({message:"Error while adding assignment"});
        console.log("Error in assignmentController.js line 32 ",e);
    }
} 
const removeAssignment =  async(req,res)=>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        const {queryInp,no} = req.body;
        
        await SAGACS.updateMany(
            queryInp,
            {$pull:{Assignments: {no:no}}}
        );
        res.json({nothing:""});
    }catch(e){
        console.log("Error at removeAssignment in assignmentController.js: ",e);
        res.json({er:e});
    }
}

const submitAssignment = async(req,res)=>{
    try{
        if(req.user.role!=='Student') {
            return res.status(403).json({message:"Access Denied"});
        }
        // queryInp ={
            // Student_id
//          sub:
        // sec:
        // }
        // selectInp={
        // Assignments:1
        // }
        const queryInp = JSON.parse(req.body.queryInp);
        const no = JSON.parse(req.body.no);
        const file ={
            data:req.file.buffer,
            contentType:req.file.mimetype,
            filename:req.file.originalname
        };
        const res = await SAGACS.findOne(queryInp);
        let student;
        for(let i=0;i<res.Assignments.length;i++) {
            if(res.Assignments[i].no===no) {
                student = res.Assignments[i];
                break;
            }
        }
        if(!student) return res.status(400).json({message:"No assignments found(st assignmnetController.js)"});
        student.subm = file;

        await student.save();
        res.status(200).json({message:"Assignment Submitted Successfully"});
    }catch(e) {
        res.status(400).json({message:"Error while submitting assignment"});
        console.log("Error in assignmentController.js in submtAssignment");
    }
} 
const prevAssignments = async(req,res)=>{
    try{
        if(req.user.role!=='Faculty') {
            return res.status(403).json({message:"Access Denied"});
        }
        console.log(1);
        const {queryInp,selectInp} = req.body;
        const students = await SAGACS.find(queryInp,selectInp);
        console.log("Students: ",students);
        res.status(200).json(students);
        
    }catch(e) {
        res.status(400).json({message:"Error at assignmentController in prevAssignments"});
    }
}
module.exports = {uploadAssignment,submitAssignment,prevAssignments,removeAssignment};