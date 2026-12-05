
"use client";

import { useState } from "react";

export default function Assistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! I'm MealMate AI. 🍽️ Ask me anything about recipes, meal planning or healthy eating!",
    },
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: error.message || "Sorry, something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <nav className="navbar">
        <h2>🥗 MealMate</h2>
        <div>
          <a href="/">Home</a>
          <a href="/recipes">Recipes</a>
          <a href="/planner">Meal Planner</a>
          <a href="/assistant">AI Assistant</a>
        </div>
      </nav>

      <section className="chat-page">
        <h1>MealMate AI 🤖</h1>
        <p>Your Personal Food Assistant</p>

        <div className="chat-box">
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender}`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="chat-message ai">
                Thinking...
              </div>
            )}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Ask me about food or recipes..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            <button onClick={sendMessage} disabled={loading}>
              Send
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
