const TaskModel = require("../models/TaskModel");
const { findTaskByProperty } = require("../service/taskService");
const customError = require("../utils/customError");

const createTask = async (req, res, next) => {
  try {
    const { title, des } = req.body;
    const userId = req.headers._id;
    const result = await TaskModel.create({ userId, title, des });

    // response to client
    return res.status(201).json({
      message: "success",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const userId = req.headers._id;
    const result = await findTaskByProperty("userId", userId);

    // response to client
    return res.status(200).json({
      message: "success",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const userId = req.headers._id;
    const taskId = req.params.taskId;
    const task = await TaskModel.find({ userId: userId, _id: taskId });
    if (task.length === 0) throw customError(400, "invalid taskId");
    await TaskModel.deleteOne({ userId: userId, _id: taskId });

    // response to client
    return res.status(200).json({
      message: "success",
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const userId = req.headers._id;
    const taskId = req.params.taskId;
    const reqBody = req.body;

    const task = await TaskModel.find({ userId: userId, _id: taskId });

    if (task.length === 0) throw customError(400, "invalid taskId");

    const result = await TaskModel.findOneAndUpdate(
      { userId: userId, _id: taskId },
      reqBody,
      { new: true }
    );

    // response to client
    return res.status(200).json({
      message: "success",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, deleteTask, updateTask };
