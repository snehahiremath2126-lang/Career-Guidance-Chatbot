
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "/api";
function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load previous chat history
  useEffect(() => {
    fetch(`${API_URL}/history`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch(() => console.log("Backend is not connected"));
  }, []);

  // Send message to chatbot
  const sendMessage = async () => {
    if (!question.trim()) return;

    const userQuestion = question;
    setQuestion("");
    setLoading(true);

    setMessages((prev) => [
      ...prev,
      { question: userQuestion, answer: "" },
    ]);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: userQuestion }),
      });

      const data = await response.json();

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = data;
        return updated;
      });
    } catch (error) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].answer =
          "Sorry, unable to connect to the server.";
        return updated;
      });
    }

    setLoading(false);
  };

  // Clear chat history
  const clearChat = async () => {
    try {
      await fetch(`${API_URL}/history`, {
        method: "DELETE",
      });
      setMessages([]);
    } catch (error) {
      alert("Unable to clear chat history");
    }
  };

  const suggestions = [
    "What can I study after 12th?",
    "Tell me about BCA",
    "What are government job options?",
    "Which skills should I learn?",
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>Career Guidance Chatbot</h1>
        <p>Your guide to a better career</p>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Welcome!</h2>
          <p>
            Ask me anything about courses, careers, skills and
            higher education.
          </p>
        </section>

        <section className="chat-box">
          <div className="chat-heading">
            <h2>Chat with Career Assistant</h2>
            <button onClick={clearChat}>Clear Chat</button>
          </div>

          <div className="messages">
            {messages.length === 0 && (
              <p className="empty">
                Hello! How can I help you with your career?
              </p>
            )}

            {messages.map((msg, index) => (
              <div key={index} className="message">
                <div className="user-message">
                  <strong>You:</strong> {msg.question}
                </div>

                <div className="bot-message">
                  <strong>Bot:</strong> {msg.answer}
                </div>
              </div>
            ))}

            {loading && <p>Bot is typing...</p>}
          </div>

          <div className="suggestions">
            <h3>Suggested Questions</h3>
            {suggestions.map((item, index) => (
              <button
                key={index}
                onClick={() => setQuestion(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="input-area">
            <input
              type="text"
              placeholder="Type your career question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button onClick={sendMessage} disabled={loading}>
              Send
            </button>
          </div>
        </section>

        <section className="info-section">
          <h2>What We Provide</h2>
          <div className="info-cards">
            <div className="info-card">
              <h3>Course Guidance</h3>
              <p>Learn about different courses and education options.</p>
            </div>

            <div className="info-card">
              <h3>Career Options</h3>
              <p>Explore career opportunities after your studies.</p>
            </div>

            <div className="info-card">
              <h3>Skill Development</h3>
              <p>Discover useful skills for your future career.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>Career Guidance Chatbot | BCA Project</p>
      </footer>
    </div>
  );
}

export default App;
