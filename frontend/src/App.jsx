import { useState, useEffect, useRef } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    setInput("");

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: userMessage.text,
      });

      const botMessage = {
        role: "bot",
        text: res.data.reply || "Sorry, I couldn't generate a reply.",
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠ Backend connection error." },
      ]);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        background: "radial-gradient(circle at top, #1b2735, #090a0f)",
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        paddingLeft: "40px",
      }}
    >
      {/* Chat window */}
      <div
        style={{
          width: "70%",
          height: "90%",
          background: "#ffffffee",
          borderRadius: "14px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px",
            background: "linear-gradient(90deg, #0984e3, #6c5ce7)",
            color: "white",
            fontSize: "28px",
            fontWeight: "bold",
            textAlign: "center",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          AI Support Bot
        </div>

        {/* Chat Area */}
        <div
          style={{
            flex: 1,
            padding: "25px",
            overflowY: "auto",
            background: "#f1f2f6",
          }}
        >
          {messages.map((msg, i) => (
            <div key={i} style={{ marginBottom: "18px" }}>
              <div
                style={{
                  maxWidth: "65%",
                  padding: "14px 20px",
                  borderRadius: "22px",
                  background:
                    msg.role === "user"
                      ? "linear-gradient(90deg, #0984e3, #74b9ff)"
                      : "#dfe6e9",
                  color: msg.role === "user" ? "white" : "#2d3436",
                  marginLeft: msg.role === "user" ? "auto" : "0",
                  textAlign: msg.role === "user" ? "right" : "left",
                  boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* Input Section */}
        <div
          style={{
            padding: "15px",
            background: "white",
            display: "flex",
            gap: "12px",
            borderTop: "1px solid #ddd",
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: "14px 18px",
              borderRadius: "25px",
              border: "1px solid #ccc",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <button
            onClick={sendMessage}
            style={{
              padding: "14px 26px",
              borderRadius: "25px",
              background: "linear-gradient(90deg, #6c5ce7, #a29bfe)",
              color: "white",
              fontSize: "16px",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
