const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    data:Buffer,
    contentType:String,
    filename:String,
});

const SAGACSSchema = new mongoose.Schema({
    id:{
        type:String,
        required:true,
    },
    sub:{
        type:String,
        required:true,
    },
    sec:{
        type:String,
        required:true,
    },
    totalClasses:{
        type:Number,
        default:0,
    },
    attendedClasses:{
        type:Number,
        default:0,
    },
    Grade:{
        type:Number,
        default:0,
    },
    Assignments:[
        {
            no:String,
            asnm:fileSchema,
            subm:fileSchema
        }
    ],
    Services:{
        bussPass:{
            type:Number,
            default:0,
        }, //fees
        hostel:{
            type:Number,
            default:0,
        }, //fees
    },
    complaints:{
        type:[String],
        default:[],
    },
});
module.exports = mongoose.model('SAGACS',SAGACSSchema);