const mongoose = require('mongoose');
const ClassesSchema = new mongoose.Schema({
    id:{
        type:String,
        required:true,
    },
    classes:{
        sub:{
            type:String,
            enum:{
                values:["DS","J","P","C","CPP","DBMS","OS","CO"],
                message:"No Such Subject Exists",
            },
            required:true,
        },
        sec:{
            type:String,
            enum:{
                values:["A","B"],
                message:"Only A and B sectons exist",
            },
            required:true,
        },
    },
});

ClassesSchema.index(
    {"classes.sub":1,'classes.sec':1},
    {unique:true,sparse:true},
    
);
console.log("Index for subject and section created successfully");
module.exports = mongoose.model('Classes',ClassesSchema);