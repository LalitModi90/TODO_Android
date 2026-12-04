const mongoose = require("mongoose");
const Task = require("../models/taskModel");

const ensureValidId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }
};

const getAllTasks = async () => {
  return Task.find().sort({ createdAt: -1 });
};

const createTask = async ({ title, description = "" }) => {
  if (!title || !title.trim()) {
    const error = new Error("Task title is required");
    error.statusCode = 400;
    throw error;
  }

  return Task.create({
    title: title.trim(),
    description: description.trim(),
  });
};

const updateTask = async (id, updates) => {
  ensureValidId(id);

  const allowedUpdates = {};
  if (updates.title !== undefined) allowedUpdates.title = updates.title;
  if (updates.description !== undefined)
    allowedUpdates.description = updates.description;
  if (updates.completed !== undefined)
    allowedUpdates.completed = updates.completed;

  const updated = await Task.findByIdAndUpdate(id, allowedUpdates, {
    new: true,
    runValidators: true,
  });

  if (!updated) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  return updated;
};

const toggleTask = async (id) => {
  ensureValidId(id);

  const task = await Task.findById(id);
  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  task.completed = !task.completed;
  return task.save();
};

const deleteTask = async (id) => {
  ensureValidId(id);

  const deleted = await Task.findByIdAndDelete(id);
  if (!deleted) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }
};

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
};
