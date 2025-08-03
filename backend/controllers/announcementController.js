const Announcements = require('../models/announcementModel.js');
const makeAnnouncement = async(req,res)=>{
    try{
        if(req.user.role!=='Admin') {
            return res.status(403).json({message:"Access Denied"});
        }
        const {announcement,durationInMins} = req.body;
        const expiresAt = new Date(Date.now()+ (durationInMins*60*1000));
        const an = new Announcements({announcement,expiresAt});
        await an.save();
        res.status(200).json(an);
    }catch(e) {
        console.log("Error at makeAnnouncement: ",e);
    }
}
const getAnnouncements = async(req,res)=>{
    try{
        if(!['Admin','Student','Faculty'].includes(req.user.role)) {
            console.log("YES: ",req.user,role);
            return res.status(403).json({message:"Access Denied"});
        }
        const {prevExp,lim} = req.body;
        let now = new Date();
        console.log("PrevExp: ",prevExp);
        if(prevExp) now = new Date(Math.max(now.getTime(),new Date(prevExp).getTime()));
        const queryInput = {
           expiresAt:{$gt:now}
        };
        const announcements = await Announcements.find(queryInput).sort({expiresAt:1}).limit(lim);
        res.json(announcements);
    }catch(e) {
        console.log("Error at makeAnnouncement: ",e);
    }
}

module.exports = {makeAnnouncement,getAnnouncements}; 