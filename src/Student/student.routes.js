import express from "express";
const routers = express.Router();
import { addStudent, getStudent, removeStudent, updateStudent } from "./student.controller.js";
routers.post("/addstudent", (req, res) => {
    addStudent(req, res)
});

routers.put("/update/:id", (req, res) => {
    updateStudent(req, res)
});
routers.delete("/delete/:id", (req, res) => {
    removeStudent(req, res)
});
routers.get("/allStudent", getStudent);



export default routers;
