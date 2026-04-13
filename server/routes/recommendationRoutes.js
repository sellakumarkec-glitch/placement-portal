const express = require("express");
const router = express.Router();
const recommendationController = require("../controllers/recommendationController");
const authenticate = require("../middleware/authenticate");

// Protected routes
router.get("/personalized", authenticate, recommendationController.getRecommendations);
router.post("/next-question", authenticate, recommendationController.suggestNextQuestion);
router.get("/daily-challenge", authenticate, recommendationController.getDailyChallenge);
router.get("/summary", authenticate, recommendationController.getPerformanceSummary);

module.exports = router;
