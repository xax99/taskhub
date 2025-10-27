// Importamos Express
import cors from "cors"
import dotenv from "dotenv"
import express from "express"
import mongoose from "mongoose"


dotenv.config()
const port = process.env.PORT|| 3001
const mongoDB = process.env.MONGO_URI
if (!mongoDB) throw new Error("MONGO_URI not defined")

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect(mongoDB!)

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  due: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

const Task = mongoose.model("Task", taskSchema, "nuada");



app.post("/api/tasks", async (req,res) => {

    const { title, due } = req.body;

    if (!title) {
        return res.status(400).json({ data: null, error: "Title is mandatory." })
    }

    const newTask = new Task({ title: title, due: due ? new Date(due) : undefined})
    await newTask.save();

    return res.status(201).json({ data: newTask, error: null })
})

app.get("/api/tasks", async (req, res) => {
  try {
    const q = (req.query.q as string)?.toLowerCase();

    let filter = {};
    if (q) {
      // Busca títulos que contengan la query, case-insensitive
      filter = { title: { $regex: q, $options: "i" } };
    }

    // Trae los documentos desde MongoDB
    const tasks = await Task.find(filter); // opcional: ordenar por fecha

    res.json({ data: tasks, error: null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ data: null, error: "Error interno del servidor" });
  }
});



app.listen(port, () => {
    console.log('Escuchando en localhost:3001/api/tasks')
})