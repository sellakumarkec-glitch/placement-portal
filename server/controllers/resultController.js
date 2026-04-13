const Result = require("../models/Result");
const User = require("../models/User");
const Question = require("../models/Question");

// Submit quiz results
exports.submitQuizResult = async (req, res) => {
  try {
    const userId = req.userId;
    const { topic, difficulty, totalQuestions, correctAnswers, score, accuracy, totalTime, questionResults } = req.body;

    // Validation
    if (!topic || !totalQuestions || correctAnswers === undefined || score === undefined || accuracy === undefined || !totalTime) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Validate accuracy is 0-100
    if (accuracy < 0 || accuracy > 100) {
      return res.status(400).json({
        success: false,
        message: "Accuracy must be between 0 and 100",
      });
    }

    // Create result
    const result = await Result.create({
      userId,
      topic,
      difficulty,
      totalQuestions,
      correctAnswers,
      score,
      accuracy,
      totalTime,
      avgTimePerQuestion: totalTime / totalQuestions,
      questionResults: questionResults || [],
      passStatus: accuracy >= 50 ? "Pass" : "Fail",
    });

    // Update user stats
    const user = await User.findById(userId);
    user.stats.totalQuizzes += 1;
    user.stats.totalScore += score;
    user.stats.averageAccuracy = (user.stats.averageAccuracy * (user.stats.totalQuizzes - 1) + accuracy) / user.stats.totalQuizzes;

    // Update weak topics
    const existingWeakTopic = user.weakTopics.find((t) => t.topic === topic);
    if (existingWeakTopic) {
      existingWeakTopic.accuracy = (existingWeakTopic.accuracy * existingWeakTopic.attemptCount + accuracy) / (existingWeakTopic.attemptCount + 1);
      existingWeakTopic.attemptCount += 1;
      existingWeakTopic.lastAttempted = new Date();
    } else {
      user.weakTopics.push({
        topic,
        accuracy,
        attemptCount: 1,
        lastAttempted: new Date(),
      });
    }

    // Sort weak topics by accuracy (ascending) to identify weakest areas
    user.weakTopics.sort((a, b) => a.accuracy - b.accuracy);

    await user.save();

    res.status(201).json({
      success: true,
      message: "Quiz result submitted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error submitting quiz result",
      error: error.message,
    });
  }
};

// Get user's quiz history
exports.getUserResults = async (req, res) => {
  try {
    const userId = req.userId;
    const { topic, limit = 10, skip = 0 } = req.query;

    const filter = { userId };
    if (topic) filter.topic = topic;

    const results = await Result.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const totalCount = await Result.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: results,
      totalCount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user results",
      error: error.message,
    });
  }
};

// Get user's performance analytics
exports.getUserAnalytics = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Get results by topic
    const resultsByTopic = await Result.aggregate([
      { $match: { userId: require("mongoose").Types.ObjectId(userId) } },
      {
        $group: {
          _id: "$topic",
          avgAccuracy: { $avg: "$accuracy" },
          totalAttempts: { $sum: 1 },
          avgScore: { $avg: "$score" },
        },
      },
    ]);

    // Get recent results
    const recentResults = await Result.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    // Get weak topics (sorted by accuracy)
    const weakTopics = user.weakTopics.slice(0, 5);

    res.status(200).json({
      success: true,
      data: {
        userStats: user.stats,
        resultsByTopic,
        weakTopics,
        recentResults,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user analytics",
      error: error.message,
    });
  }
};

// Get detailed result
exports.getResultDetail = async (req, res) => {
  try {
    const { resultId } = req.params;
    const userId = req.userId;

    const result = await Result.findById(resultId).populate("userId", "name email");

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found",
      });
    }

    // Check ownership
    if (result.userId._id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized access to result",
      });
    }

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching result detail",
      error: error.message,
    });
  }
};

// Get leaderboard (top performers)
exports.getLeaderboard = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const leaderboard = await User.find()
      .select("name stats.averageAccuracy stats.totalQuizzes stats.totalScore -_id")
      .sort({ "stats.averageAccuracy": -1, "stats.totalQuizzes": -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      data: leaderboard,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching leaderboard",
      error: error.message,
    });
  }
};
