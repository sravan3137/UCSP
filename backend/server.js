const app = require('./app.js');
const connectDB = require('./config/db.js');
require('dotenv').config();

connectDB();
const PORT = 4000;
app.listen(PORT,(req,res)=>{
    console.log("Server Started at http://localhost:4000");
});