const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ================= MONGODB =================
mongoose
  .connect(process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/exam_system", { dbName: process.env.DB_NAME || "exam_system" })
  .then(async () => {
    console.log("MongoDB connected");
    await seedQuestions();
  })
  .catch((err) => console.error("MongoDB connection error:", err.message));

// ================= SCHEMA =================
const QuestionSchema = new mongoose.Schema({
  subject: {
    type: String,
    enum: ["english", "it"],
    required: true,
  },
  question: String,
  options: {
    type: [String],
    validate: (v) => v.length === 4,
  },
  correctAnswer: String,
});

const Question = mongoose.model("Question", QuestionSchema);

// ================= SEED (BOSHLANG‘ICH 10+10) =================
const seedQuestions = async () => {
  const englishCount = await Question.countDocuments({ subject: "english" });
  const itCount = await Question.countDocuments({ subject: "it" });

  if (englishCount >= 10 && itCount >= 10) {
    console.log("Boshlang‘ich savollar mavjud");
    return;
  }

  const questions = [
    // ===== ENGLISH =====
    {
      subject: "english",
      question: "Past tense of 'go'?",
      options: ["goed", "went", "goes", "gone"],
      correctAnswer: "went",
    },
    {
      subject: "english",
      question: "Plural of 'child'?",
      options: ["childs", "children", "childes", "childrens"],
      correctAnswer: "children",
    },
    {
      subject: "english",
      question: "Opposite of hot?",
      options: ["warm", "cold", "cool", "boiling"],
      correctAnswer: "cold",
    },
    {
      subject: "english",
      question: "Synonym of big?",
      options: ["small", "large", "tiny", "short"],
      correctAnswer: "large",
    },
    {
      subject: "english",
      question: "She ___ coffee",
      options: ["don't like", "doesn't like", "not like", "didn't like"],
      correctAnswer: "doesn't like",
    },
    {
      subject: "english",
      question: "Which is an adverb?",
      options: ["quick", "quickly", "quicker", "quickest"],
      correctAnswer: "quickly",
    },
    {
      subject: "english",
      question: "Comparative of good?",
      options: ["gooder", "better", "best", "more good"],
      correctAnswer: "better",
    },
    {
      subject: "english",
      question: "Correct preposition: interested ___ music",
      options: ["on", "in", "at", "with"],
      correctAnswer: "in",
    },
    {
      subject: "english",
      question: "He ___ finished",
      options: ["has", "have", "is", "was"],
      correctAnswer: "has",
    },
    {
      subject: "english",
      question: "Which is correct?",
      options: [
        "Where you are going?",
        "Where are you going?",
        "Where you going are?",
        "Where going you?",
      ],
      correctAnswer: "Where are you going?",
    },

    // ===== IT =====
    {
      subject: "it",
      question: "CPU stands for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Control Program Unit",
        "Central Power Unit",
      ],
      correctAnswer: "Central Processing Unit",
    },
    {
      subject: "it",
      question: "Which is OS?",
      options: ["HTML", "Windows", "CPU", "Google"],
      correctAnswer: "Windows",
    },
    {
      subject: "it",
      question: "HTML stands for?",
      options: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "Hyper Tool Language",
        "Hyper Transfer Language",
      ],
      correctAnswer: "HyperText Markup Language",
    },
    {
      subject: "it",
      question: "Input device?",
      options: ["Monitor", "Keyboard", "Speaker", "Printer"],
      correctAnswer: "Keyboard",
    },
    {
      subject: "it",
      question: "RAM means?",
      options: [
        "Read Access Memory",
        "Random Access Memory",
        "Run Access Memory",
        "Real Access Memory",
      ],
      correctAnswer: "Random Access Memory",
    },
    {
      subject: "it",
      question: "Programming language?",
      options: ["HTTP", "CSS", "JavaScript", "WWW"],
      correctAnswer: "JavaScript",
    },
    {
      subject: "it",
      question: "Database?",
      options: ["React", "NodeJS", "MongoDB", "Express"],
      correctAnswer: "MongoDB",
    },
    {
      subject: "it",
      question: "URL means?",
      options: [
        "Uniform Resource Locator",
        "Universal Resource Link",
        "Unique Resource Location",
        "Uniform Read Link",
      ],
      correctAnswer: "Uniform Resource Locator",
    },
    {
      subject: "it",
      question: "Web protocol?",
      options: ["FTP", "HTTP", "SMTP", "IP"],
      correctAnswer: "HTTP",
    },
    {
      subject: "it",
      question: "IT stands for?",
      options: [
        "Information Technology",
        "Internet Technology",
        "Information Transfer",
        "Intelligent Tool",
      ],
      correctAnswer: "Information Technology",
    },
  ];

  await Question.insertMany(questions);
  console.log("Boshlang‘ich savollar qo‘shildi");
};

// ================= API =================

// 🔐 Admin yangi savol qo‘shadi (cheksiz)
app.post("/api/admin/add-question", async (req, res) => {
  const { subject, question, options, correctAnswer } = req.body;

  if (!["english", "it"].includes(subject))
    return res.status(400).json({ error: "Noto‘g‘ri subject" });

  if (!options || options.length !== 4)
    return res.status(400).json({ error: "4 ta variant shart" });

  await Question.create({ subject, question, options, correctAnswer });
  res.json({ success: true });
});

// 🎯 TEST BOSHLASH (HAR SAFAR 10 TA)
app.get("/api/questions/:subject", async (req, res) => {
  const { subject } = req.params;

  const questions = await Question.aggregate([
    { $match: { subject } },
    { $sample: { size: 10 } },
  ]);

  res.json(questions);
});

// ================= SERVER =================
const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => res.json({ status: "ok" }));
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
