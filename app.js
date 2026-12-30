import express from 'express';
const app = express();
import cors from 'cors';
import connectdb from './database/db.js';
import userRouter from './modules/Authentication/index.js';
import facultyRouter from './modules/Faculity/index.js';
import academicProgramRouter from './modules/academicPrograms/index.js';
import departmentRouter from './modules/departments/index.js';
import trainingScheduleRouter from './modules/trainingschedule/index.js';
import activityRouter from './modules/activities/index.js';
import achievementRouter from './modules/achievements/index.js';
import shineStarRouter from './modules/shineStars/index.js';
import sportsFacilityRouter from './modules/sportsfacilities/index.js';
import galleryRouter from './modules/gallery/index.js';
import dashboardRouter from './modules/dashboard/index.js';


app.use(express.json());


app.use(cors({
    origin : ["https://gcmsadminpanel.vercel.app","http://localhost:5173","http://localhost:5174", "https://gcms-school-website.vercel.app"],
    methods : ["GET", "POST", "PATCH", "PUT", "DELETE"]
}))


connectdb();


app.use('/api/v1', userRouter)
app.use('/api/v1', facultyRouter)
app.use('/api/v1', academicProgramRouter)
app.use('/api/v1', departmentRouter)
app.use('/api/v1', trainingScheduleRouter)
app.use('/api/v1', activityRouter)
app.use('/api/v1', achievementRouter)
app.use('/api/v1', shineStarRouter)
app.use('/api/v1', sportsFacilityRouter)
app.use('/api/v1', galleryRouter)
app.use('/api/v1', dashboardRouter)


export {
    app
}





