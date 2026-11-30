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


app.use(express.json());


app.use(cors({
    origin : "*",
}))


connectdb();


app.use('/api/v1', userRouter)
app.use('/api/v1', facultyRouter)
app.use('/api/v1', academicProgramRouter)
app.use('/api/v1', departmentRouter)
app.use('/api/v1', trainingScheduleRouter)
app.use('/api/v1', activityRouter)


export {
    app
}





