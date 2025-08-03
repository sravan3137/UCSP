const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema({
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
    year:{
        type:String,
        required:true,
        match:/^[1-4]$/,
    },
    branch:{
        type:String,
        required:true,
    },
    section:{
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
    },
    services:{
        busspass:[{
            address:{
                type:String,
                
            },
            nod:{
                type:String,
                
            },
            appliedOn:{
                type:Date,
                
            },
            status:{
                type:String,
                default:"Requested"
            },
        }],
        leaves:[{
            from:{
                type:Date,
                
            },
            to:{
                type:Date,
                
            },
            reason:{
                type:String,
                
            },
            appliedOn:{
                type:Date,
                
            },
            status:{
                type:String,
                default:"Requested"
            },
        }],
        
    }
});
module.exports = mongoose.model('Student',StudentSchema);