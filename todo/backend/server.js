const express=require('express');
const Todo=require('./schema');
const cors=require('cors');
let app=express();
app.use(express.json());
app.use(cors());
app.listen(7000,()=>console.log("Server running on 7000"));

app.get("/gettasks", async (req, res) => {
  try {
    const tasks = await Todo.find().sort({ date: -1 }); // newest first
    res.json(tasks);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Add new task
app.post("/addtask", async (req, res) => {
  try {
    const { task } = req.body;
    if (!task || task.trim() === "") return res.status(400).send("Task is required");

    const newTask = new Todo({ task });
    const savedTask = await newTask.save();
    res.json(savedTask);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Toggle status
app.put("/updatetask/:id", async (req, res) => {
  try {
    // Toggle status using $bit XOR
    const updatedTask = await Todo.findByIdAndUpdate(
      req.params.id,
      [{ $set: { status: { $not: "$status" } } }], // Aggregation pipeline toggle
      { new: true } // return updated document
    );

    if (!updatedTask) return res.status(404).send("Task not found");

    res.json(updatedTask);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error updating task");
  }
});


// Delete task
app.delete("/deletetask/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.send("Deleted");
  } catch (err) {
    res.status(500).send(err.message);
  }
});
