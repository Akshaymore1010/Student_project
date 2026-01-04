import mongoose from 'mongoose';
import express from "express";
import router from './index.js';


const port = 3000;
const app = express();
app.use(express.json());
app.use(router)

mongoose.connect("mongodb://localhost:27017/school")
    .then(() => console.log("mongoose connect succefully!"))
    .catch((err) => console.log(err));



app.listen(port, () => {
    console.log(`severer is running in the http://localhost:${port}`);

})
