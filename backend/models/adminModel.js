const mongoose = require('mongoose');
const AdminSchema = new mongoose.Schema({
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
    role:{
        type:String,
    },
    phno:{
        type:String,
        required:true,
        match:[/^\d{10}$/, "Phone number must be exactly 10 digits"],
    },
    id:{
        type:String,
        required:true,
        enum:{
            values:['ad1','ad2','ad3','ad4','ad5','ad6','ad7'],
            message:"You are not an Admin",
        }
    },
    password:{
        type:String,
        required:true,
        match:[/^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{3,}$/,"Password Does not have all neccesities"],
    },
    
});
module.exports = mongoose.model('Admin',AdminSchema);