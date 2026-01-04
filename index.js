import express from "express";

const router = express.Router();


import StudentRoutes from './src/Student/student.routes.js';
router.use('/student', StudentRoutes);


export default router;
