const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const Task = require("./models/Task");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

app.post("/tasks", async(req,res)=>{

    const task = new Task(req.body);

    await task.save();

    res.json(task);

});

app.get("/tasks", async(req,res)=>{

    const tasks = await Task.find();

    res.json(tasks);

});

app.put("/tasks/:id", async(req,res)=>{

    await Task.findByIdAndUpdate(req.params.id,{
        status:"Completed"
    });

    res.json({message:"Task Updated"});

});

app.delete("/tasks/:id", async(req,res)=>{

    await Task.findByIdAndDelete(req.params.id);

    res.json({message:"Task Deleted"});

});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server Running on ${PORT}`);
});