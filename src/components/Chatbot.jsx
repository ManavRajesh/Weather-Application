import { useState } from "react";
import { createChatbotReply } from "../services/chatService";

function Chatbot({ weather, forecast }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I am WeatherBot powered by Gemini AI. Ask me about the current weather, temperature, rain chances, humidity, wind, or tomorrow's forecast.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = (newMessage) => {
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    addMessage({ sender: "user", text: trimmed });
    setInput("");
    setIsTyping(true);

    try {
      const reply = await createChatbotReply(trimmed, weather, forecast);
      addMessage({ sender: "bot", text: reply });
    } catch (error) {
      console.error('Chatbot error:', error);
      addMessage({
        sender: "bot",
        text: "Sorry, I'm having trouble connecting right now. Please try again later."
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <section className="chatbot-panel">
      <div className="chatbot-header">
        <div>
          <h2>Weather Chatbot</h2>
          <p>Ask a question about the current weather or forecast.</p>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((message, index) => (
          <div
            key={`${message.sender}-${index}`}
            className={`chatbot-message ${message.sender}`}
          >
            {message.text}
          </div>
        ))}
        {isTyping && (
          <div className="chatbot-message bot typing">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
      </div>

      <div className="chatbot-input-row">
        <input
          type="text"
          value={input}
          placeholder="Type a question..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isTyping}
        />
        <button onClick={handleSend} disabled={isTyping}>
          {isTyping ? "..." : "Send"}
        </button>
      </div>
    </section>
  );
}

export default Chatbot;
