

const mongoose = require('mongoose');
const announcementSchema = new mongoose.Schema({
    announcement:{
        type:String,
        required:true
    },
    expiresAt:{
        type:Date,
        required:true,
        index:{expires:0},
    },
});

module.exports=mongoose.model('Announcements',announcementSchema);