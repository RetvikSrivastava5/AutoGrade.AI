const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chat.controller");

router.post("/feedback", chatController.getFeedback);

module.exports = router;
