const Question = require("../models/Question");

// Get all questions with filters
exports.getAllQuestions = async (req, res) => {
  try {
    const { topic, difficulty, company, limit = 10, skip = 0 } = req.query;

    // Build filter
    const filter = {};
    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = difficulty;
    if (company) filter.company = company;

    const questions = await Question.find(filter)
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const totalCount = await Question.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: questions,
      totalCount,
      currentPage: Math.floor(parseInt(skip) / parseInt(limit)) + 1,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching questions",
      error: error.message,
    });
  }
};

// Get questions by topic
exports.getQuestionsByTopic = async (req, res) => {
  try {
    const { topic, difficulty = "Medium", limit = 10 } = req.query;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const questions = await Question.find({
      topic,
      difficulty,
    }).limit(parseInt(limit));

    res.status(200).json({
      success: true,
      data: questions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching questions by topic",
      error: error.message,
    });
  }
};

// Get a single question
exports.getQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findById(id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    res.status(200).json({
      success: true,
      data: question,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching question",
      error: error.message,
    });
  }
};

// Get random questions for a quiz
exports.getRandomQuestions = async (req, res) => {
  try {
    const { topic, difficulty, count = 5 } = req.query;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const filter = { topic };
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.aggregate([
      { $match: filter },
      { $sample: { size: parseInt(count) } },
    ]);

    res.status(200).json({
      success: true,
      data: questions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching random questions",
      error: error.message,
    });
  }
};

// Get available topics
exports.getTopics = async (req, res) => {
  try {
    const topics = await Question.distinct("topic");
    res.status(200).json({
      success: true,
      data: topics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching topics",
      error: error.message,
    });
  }
};

// Create a new question (admin only)
exports.createQuestion = async (req, res) => {
  try {
    const { questionText, options, correctAnswer, topic, difficulty, explanation, company } = req.body;

    // Validation
    if (!questionText || !options || correctAnswer === undefined || !topic) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const question = await Question.create({
      questionText,
      options,
      correctAnswer,
      topic,
      difficulty: difficulty || "Medium",
      explanation: explanation || "",
      company: company || "General",
    });

    res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: question,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating question",
      error: error.message,
    });
  }
};
