const express = require("express");
const router = express.Router();
const questionController = require("../controllers/questionController");
const authenticate = require("../middleware/authenticate");

// Public routes
router.get("/all", questionController.getAllQuestions);
router.get("/topics", questionController.getTopics);
router.get("/topic", questionController.getQuestionsByTopic);
router.get("/random", questionController.getRandomQuestions);
router.get("/:id", questionController.getQuestion);

// Protected routes (admin only in real application)
router.post("/create", authenticate, questionController.createQuestion);

module.exports = router;
