// IMPORTS

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser'); 
const userRoutes = require('./routes/userRoutes.js');
const classesRoutes = require('./routes/classesRoutes.js');
const facultyRoutes = require('./routes/facultyRoutes.js');
const assignmentRoutes = require('./routes/assignmentRoutes.js');
const commonRoutes = require('./routes/commonRoutes.js');
const announcementRoutes = require('./routes/announcementRoutes.js');
const serviceRoutes = require('./routes/serviceRoutes.js');
// APP
const app = express();


app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}));
app.use(express.json());
app.use(cookieParser());

app.use('/classes',classesRoutes);
app.use('/user',userRoutes);
app.use('/faculty',facultyRoutes);
app.use('/assignment',assignmentRoutes);
app.use('/common',commonRoutes);
app.use('/announcements',announcementRoutes);
app.use('/service',serviceRoutes);
module.exports = app;