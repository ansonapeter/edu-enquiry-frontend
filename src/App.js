import { useState, useRef, useEffect } from "react";
import axios from "axios";

const BOT_AVATAR = "🎓";
const USER_AVATAR = "👤";

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! 👋 Welcome to EduTech Academy. I'm your AI Enquiry Assistant. Please enter your name and email below, then ask me anything about our courses, fees, or admissions!",
    },
  ]);
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!name || !email) {
      alert("Please enter your name and email first!");
      return;
    }
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setSubmitted(true);

    try {
      const res = await axios.post("http://localhost:8080/api/enquiry", {
        name,
        email,
        question: input,
      });
      const botMsg = { role: "bot", text: res.data.response };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Sorry, something went wrong. Please try again!" },
      ]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* HEADER */}
        <div style={styles.header}>
          <div style={styles.headerAvatar}>🎓</div>
          <div>
            <div style={styles.headerTitle}>EduTech Academy</div>
            <div style={styles.headerSub}>AI Enquiry Assistant • Online</div>
          </div>
        </div>

        {/* CHAT AREA */}
        <div style={styles.chatArea}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.msgRow,
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              {msg.role === "bot" && (
                <div style={styles.avatar}>{BOT_AVATAR}</div>
              )}
              <div
                style={{
                  ...styles.bubble,
                  backgroundColor: msg.role === "user" ? "#25D366" : "#ffffff",
                  color: msg.role === "user" ? "#fff" : "#111",
                  borderRadius:
                    msg.role === "user"
                      ? "18px 18px 4px 18px"
                      : "18px 18px 18px 4px",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                }}
              >
                {msg.text}
              </div>
              {msg.role === "user" && (
                <div style={styles.avatar}>{USER_AVATAR}</div>
              )}
            </div>
          ))}

          {loading && (
            <div style={{ ...styles.msgRow, justifyContent: "flex-start" }}>
              <div style={styles.avatar}>{BOT_AVATAR}</div>
              <div style={{ ...styles.bubble, backgroundColor: "#fff" }}>
                <span style={styles.typing}>● ● ●</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* USER DETAILS */}
        <div style={styles.userDetails}>
          <input
            style={styles.detailInput}
            type="text"
            placeholder="👤 Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={submitted}
          />
          <input
            style={styles.detailInput}
            type="email"
            placeholder="📧 Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitted}
          />
        </div>

        {/* INPUT AREA */}
        <div style={styles.inputArea}>
          <input
            style={styles.input}
            type="text"
            placeholder="Ask about courses, fees, admissions..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            style={{
              ...styles.sendBtn,
              opacity: loading ? 0.6 : 1,
            }}
            onClick={handleSend}
            disabled={loading}
          >
            ➤
          </button>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#e5ddd5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', sans-serif",
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c5b9ad' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
  },
  container: {
    width: "420px",
    height: "680px",
    backgroundColor: "#f0f0f0",
    borderRadius: "16px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
  },
  header: {
    backgroundColor: "#075E54",
    color: "#fff",
    padding: "14px 18px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  headerAvatar: {
    fontSize: "32px",
    backgroundColor: "#128C7E",
    borderRadius: "50%",
    width: "44px",
    height: "44px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontWeight: "700",
    fontSize: "16px",
  },
  headerSub: {
    fontSize: "12px",
    color: "#a8d5b5",
    marginTop: "2px",
  },
  chatArea: {
    flex: 1,
    overflowY: "auto",
    padding: "16px 12px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    backgroundColor: "#e5ddd5",
  },
  msgRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: "8px",
  },
  avatar: {
    fontSize: "22px",
    flexShrink: 0,
  },
  bubble: {
    maxWidth: "75%",
    padding: "10px 14px",
    fontSize: "14px",
    lineHeight: "1.5",
    whiteSpace: "pre-wrap",
  },
  typing: {
    color: "#999",
    letterSpacing: "3px",
    fontSize: "18px",
  },
  userDetails: {
    backgroundColor: "#fff",
    padding: "8px 12px",
    display: "flex",
    gap: "8px",
    borderTop: "1px solid #e0e0e0",
  },
  detailInput: {
    flex: 1,
    padding: "7px 10px",
    borderRadius: "20px",
    border: "1px solid #ddd",
    fontSize: "13px",
    outline: "none",
    backgroundColor: "#f9f9f9",
  },
  inputArea: {
    backgroundColor: "#f0f0f0",
    padding: "10px 12px",
    display: "flex",
    gap: "8px",
    alignItems: "center",
    borderTop: "1px solid #ddd",
  },
  input: {
    flex: 1,
    padding: "10px 16px",
    borderRadius: "24px",
    border: "none",
    fontSize: "14px",
    outline: "none",
    backgroundColor: "#fff",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  sendBtn: {
    backgroundColor: "#25D366",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "42px",
    height: "42px",
    fontSize: "18px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  },
};