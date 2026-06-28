const express = require("express");

const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create Task
router.post("/", authMiddleware, async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      user: req.user,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Get All Tasks
router.get("/", authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user,
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Update Task
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updatedTask =
      await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Delete Task
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await Task.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Task deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;