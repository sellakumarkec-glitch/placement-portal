const express = require("express");
const router = express.Router();
const resultController = require("../controllers/resultController");
const authenticate = require("../middleware/authenticate");

// Protected routes
router.post("/submit", authenticate, resultController.submitQuizResult);
router.get("/my-results", authenticate, resultController.getUserResults);
router.get("/analytics", authenticate, resultController.getUserAnalytics);
router.get("/detail/:resultId", authenticate, resultController.getResultDetail);
router.get("/leaderboard", authenticate, resultController.getLeaderboard);

module.exports = router;
