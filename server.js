const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let tasks = [];

// get tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// add task
app.post("/add", (req, res) => {
  tasks.push(req.body.task);
  res.send("Task added");
});

// delete task
app.delete("/delete/:index", (req, res) => {
  tasks.splice(req.params.index, 1);
  res.send("Deleted");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
