
// backend/index.js

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary chat history
let chatHistory = [];

// Test backend route
app.get("/", (req, res) => {
  res.send("Career Guidance Chatbot Backend is Working!");
});

// Chatbot response function
function getBotResponse(message) {
  const msg = message.toLowerCase();

  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hello! Welcome to Career Guidance Chatbot. How can I help you?";
  }

  if (msg.includes("12th") || msg.includes("puc")) {
    return "After 12th or PUC, you can choose courses like BCA, BBA, BCom, BA, BSc and many more.";
  }

  if (msg.includes("bca")) {
    return "BCA is Bachelor of Computer Applications. You can explore careers in software development, web development and IT.";
  }

  if (msg.includes("bba")) {
    return "BBA is Bachelor of Business Administration. It helps you explore management and business careers.";
  }

  if (msg.includes("bcom")) {
    return "BCom is Bachelor of Commerce. You can explore careers in accounting, banking and finance.";
  }

  if (msg.includes("government") || msg.includes("govt")) {
    return "You can explore government job opportunities through SSC, banking, railway and state government exams. Check the eligibility for each exam.";
  }

  if (msg.includes("private")) {
    return "Private sector career options include software development, marketing, accounting, teaching and many other fields.";
  }

  if (msg.includes("skill")) {
    return "Important skills include communication, computer knowledge, programming, problem-solving and teamwork.";
  }

  if (msg.includes("programming") || msg.includes("coding")) {
    return "You can start learning C, Python, Java, HTML, CSS and JavaScript.";
  }

  if (msg.includes("salary")) {
    return "Salary depends on your qualification, skills, experience and job role.";
  }

  if (msg.includes("thank")) {
    return "You're welcome! Best wishes for your career.";
  }

  return "Please ask me about courses, BCA, BBA, government jobs, private jobs or career skills.";
}

// Send chat message
app.post("/api/chat", (req, res) => {
  const { question } = req.body;

  if (!question || !question.trim()) {
    return res.status(400).json({
      message: "Please enter a question."
    });
  }

  const answer = getBotResponse(question);

  const newChat = {
    question: question,
    answer: answer,
    date: new Date()
  };

  chatHistory.push(newChat);

  res.json(newChat);
});

// Get chat history
app.get("/api/history", (req, res) => {
  res.json(chatHistory);
});

// Clear chat history
app.delete("/api/history", (req, res) => {
  chatHistory = [];

  res.json({
    message: "Chat history cleared successfully."
  });
});

// Start server
const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
