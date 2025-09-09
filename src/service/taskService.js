const TaskModel = require("../models/TaskModel");

const findTaskByProperty = (property, value) => {
  return TaskModel.find({ [property]: value });
};

module.exports = { findTaskByProperty };
