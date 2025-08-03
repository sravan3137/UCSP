const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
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
        enum:{
            values:["Student","Admin","Faculty"],
            message:"Choose the correct role",
        }
    },
    password:{
        type:String,
        required:true,
        match:[/^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{3,}$/,"Password Does not have all neccesities"],
    },

});
module.exports = mongoose.model('User',userSchema);