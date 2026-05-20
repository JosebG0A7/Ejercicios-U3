require("./db");

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

const taskSchema = new mongoose.Schema({

    title: String,
    description: String,
    date: String

});

const Task = mongoose.model("Task", taskSchema);

app.get("/", (req, res) => {

    res.send("Backend funcionando");

});

app.post("/addTask", async (req, res) => {

    const task = new Task({

        title: req.body.title,
        description: req.body.description,
        date: req.body.date

    });

    await task.save();

    res.send("Tarea guardada");

});

app.get("/getTasks", async (req, res) => {

    const tasks = await Task.find();

    res.json(tasks);

});

app.delete("/deleteTask/:id", async (req, res) => {

    await Task.findByIdAndDelete(req.params.id);

    res.send("Tarea eliminada");

});

app.listen(3000, () => {

    console.log("Servidor corriendo en puerto 3000");

});