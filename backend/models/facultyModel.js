const mongoose = require('mongoose');
const FacultySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter valid Email Id"],
        validate:{
            validator: async function(val) {
                const exists = await this.constructor.findOne({email:val});
                return !exists;
            },
            message:"Email Already Exists",
        }
    },
    phno:{
        type:String,
        required:true,
        match:[/^\d{10}$/, "Phone number must be exactly 10 digits"],
    },
    role:{
        type:String,
    },
    desgn:{
        type:String,
        required:true,
    },
    field:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
        match:[/^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{3,}$/,"Password Does not have all neccesities"],
    },
    id:{
        type:String,
        required:true,
        unique:true,
        validate:{
            validator: async function(val) {
                const exists = await this.constructor.findOne({id:val});
                return !exists;
            },
            message:"id Already Exists",
        }
    },
    // classes:{
    //     sub:{
    //         type:String,
    //         enum:{
    //             values:["DS","J","P","C","CPP","DBMS","OS","CO"],
    //             message:"No Such Subject Exists",
    //         },
            
    //     },
    //     sec:{
    //         type:String,
    //         enum:{
    //             values:["A","B"],
    //             message:"Only A and B sectons exist",
    //         },
            
    //     },
    // },
});


module.exports = mongoose.model('Faculty',FacultySchema);