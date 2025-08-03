const mongoose = require('mongoose');
const serviceSchema = new mongoose.Schema({
    id:{
        type:String,
        required:true,
    },
    reqType:{
        type:String,
        required:true,
    },
    appliedOn:{
        type:Date,
        required:true,
    },
    status:{
        type:String,
        default:"Waiting",
    },

});
module.exports=mongoose.model('Services',serviceSchema);