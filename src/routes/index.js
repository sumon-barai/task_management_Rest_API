const express = require("express");
const { authRouter } = require("./auth");
const { taskRouter } = require("./task");

const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    message: "ok",
  });
});

router.use("/auth", authRouter);
router.use("/tasks", taskRouter);

module.exports = router;
