import express from "express";
import dotenv from "dotenv/config";
import connectDB from "./config/db.js";

import dns from "dns";
dns.setServers(['1.1.1.1', '8.8.8.8']);

import Student from "./models/studentModel.js";

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(express.json());

app.post('/api/students', async (req,res) => {

    try{
        // console.log(req.body);
        // res.status(200).json({
        //     message: "New student added!"
        // })
        const student = await Student.create(req.body);
        console.log(req.body);

        res.status(201).json({
            message: "New student added!"
        });

    }catch(err){
        console.log(err);

        res.status(500).json({
            message: "Failed to create student",
            error: err.message,
        });
    }
});

app.get('/api/students/:id/topic')

app.listen(PORT, () =>{
    console.log(`Server is running on ${PORT}`);
});