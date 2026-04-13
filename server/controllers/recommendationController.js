const User = require("../models/User");
const Result = require("../models/Result");
const Question = require("../models/Question");

// Get personalized recommendations
exports.getRecommendations = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // If no weak topics, recommend all topics
    if (user.weakTopics.length === 0) {
      const allTopics = await Question.aggregate([
        {
          $group: {
            _id: "$topic",
            count: { $sum: 1 },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        message: "No performance data yet. Try any topic!",
        data: {
          recommendedTopics: allTopics,
          recommendedQuestions: [],
        },
      });
    }

    // Sort weak topics by accuracy (ascending)
    const sortedWeakTopics = [...user.weakTopics].sort((a, b) => a.accuracy - b.accuracy);

    // Get top 3 weakest topics
    const topWeakTopics = sortedWeakTopics.slice(0, 3);

    // For each weak topic, recommend questions with adaptive difficulty
    let recommendedQuestions = [];

    for (const weakTopic of topWeakTopics) {
      // Determine difficulty based on accuracy
      let recommendedDifficulty = "Medium";
      if (weakTopic.accuracy < 30) {
        recommendedDifficulty = "Easy"; // Practice easier questions first
      } else if (weakTopic.accuracy < 60) {
        recommendedDifficulty = "Medium"; // Continue with medium
      } else if (weakTopic.accuracy < 80) {
        recommendedDifficulty = "Hard"; // Try harder questions
      } else {
        recommendedDifficulty = "Hard"; // Mastery level
      }

      // Fetch 3 questions from this topic with recommended difficulty
      const questionsForTopic = await Question.find({
        topic: weakTopic.topic,
        difficulty: recommendedDifficulty,
      }).limit(3);

      recommendedQuestions.push({
        topic: weakTopic.topic,
        accuracy: weakTopic.accuracy.toFixed(2),
        recommendedDifficulty,
        questions: questionsForTopic,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        weakTopics: topWeakTopics,
        recommendedQuestions,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error generating recommendations",
      error: error.message,
    });
  }
};

// Suggest next question based on performance
exports.suggestNextQuestion = async (req, res) => {
  try {
    const userId = req.userId;
    const { currentTopic } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Find performance for current topic
    const topicPerformance = user.weakTopics.find((t) => t.topic === currentTopic);

    let nextTopic = currentTopic;
    let nextDifficulty = "Medium";

    if (topicPerformance) {
      const accuracy = topicPerformance.accuracy;

      // Suggest difficulty based on performance
      if (accuracy < 40) {
        nextDifficulty = "Easy";
      } else if (accuracy < 70) {
        nextDifficulty = "Medium";
      } else {
        nextDifficulty = "Hard";
      }

      // If doing very well, suggest switching to weak topic
      if (accuracy > 85 && user.weakTopics.length > 1) {
        const weakestTopic = user.weakTopics.reduce((prev, current) =>
          current.accuracy < prev.accuracy ? current : prev
        );
        nextTopic = weakestTopic.topic;
        nextDifficulty = "Easy";
      }
    }

    // Get a random question with suggested difficulty
    const nextQuestion = await Question.aggregate([
      {
        $match: {
          topic: nextTopic,
          difficulty: nextDifficulty,
        },
      },
      { $sample: { size: 1 } },
    ]);

    if (nextQuestion.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No more questions available for this difficulty level",
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        suggestedTopic: nextTopic,
        suggestedDifficulty: nextDifficulty,
        question: nextQuestion[0],
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error suggesting next question",
      error: error.message,
    });
  }
};

// Get daily challenge
exports.getDailyChallenge = async (req, res) => {
  try {
    const userId = req.userId;

    // Get a random "Hard" question for daily challenge
    const dailyChallenge = await Question.aggregate([
      {
        $match: {
          difficulty: "Hard",
        },
      },
      { $sample: { size: 1 } },
    ]);

    if (dailyChallenge.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No daily challenge available",
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: dailyChallenge[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching daily challenge",
      error: error.message,
    });
  }
};

// Get performance summary for dashboard
exports.getPerformanceSummary = async (req, res) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Get stats
    const stats = user.stats;

    // Get results for last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentPerformance = await Result.aggregate([
      {
        $match: {
          userId: new (require("mongoose").Types.ObjectId)(userId),
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: null,
          avgAccuracy: { $avg: "$accuracy" },
          totalQuizzes: { $sum: 1 },
          avgScore: { $avg: "$score" },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        overall: stats,
        recentPerformance: recentPerformance[0] || {
          avgAccuracy: 0,
          totalQuizzes: 0,
          avgScore: 0,
        },
        weakAreas: user.weakTopics.slice(0, 3),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching performance summary",
      error: error.message,
    });
  }
};
