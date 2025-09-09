const express = require("express");
const taskController = require("../controllers/taskController");
const authVerifyMiddleware = require("../middleware/authVerifyMiddleware");
const router = express.Router();

router.use(authVerifyMiddleware);

router.post("/", taskController.createTask);
router.get("/", taskController.getTasks);
router.delete("/:taskId", taskController.deleteTask);
router.patch("/:taskId", taskController.updateTask);

module.exports = { taskRouter: router };
