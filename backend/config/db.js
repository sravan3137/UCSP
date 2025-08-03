const mongoose = require('mongoose');
// DATABASE CONNECTION
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI,{});
        console.log("Database Connected Successfully");
    }catch(e) {
        console.log("Failed Connecting to database");
    }
}
module.exports = connectDB;