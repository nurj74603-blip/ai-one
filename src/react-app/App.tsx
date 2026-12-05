

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

const languages = [
  "English", "हिन्दी", "বাংলা", "اردو", "नेपाली",
  "Español", "Deutsch", "Français", "العربية", "中文"
];

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const question = input.trim();
    if (!question || loading) return;

    setMessages(prev => [
      ...prev,
      { role: "user", text: question }
    ]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          language
        })
      });

      if (!response.ok) {
        throw new Error("AI server is not connected yet.");
      }

      const data = await response.json();

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || data.response || "No response received."
        }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: "ONE AI का Chat Engine अभी कनेक्ट नहीं हुआ है। अगला सेटअप पूरा होने पर AI जवाब देना शुरू करेगा।"
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function newChat() {
    setMessages([]);
    setInput("");
  }

  return (
    <div className="one-app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #080b18; }
        .one-app {
          min-height: 100vh;
          background: radial-gradient(circle at top right,#25205a,#0b1024 45%,#070914);
          color: white;
          font-family: Arial, sans-serif;
          display: flex;
          flex-direction: column;
        }
        .top {
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 18px;
          border-bottom: 1px solid #ffffff18;
          background: #101329cc;
        }
        .brand { display:flex; align-items:center; gap:10px; }
        .logo {
          width:42px; height:42px; border-radius:14px;
          display:grid; place-items:center;
          font-size:24px; font-weight:bold;
          background:linear-gradient(135deg,#377cff,#a43cff);
          box-shadow:0 0 22px #6655ff77;
        }
        .brand h2 { margin:0; font-size:21px; letter-spacing:1px; }
        .brand small { color:#9da8d0; font-size:11px; }
        .new-btn {
          border:1px solid #6655bb;
          background:#27204a; color:white;
          border-radius:12px; padding:10px 13px;
          font-size:12px; cursor:pointer;
        }
        .main {
          width:100%; max-width:850px;
          margin:auto; padding:25px 17px;
          flex:1; display:flex; flex-direction:column;
        }
        .welcome { text-align:center; margin:auto 0 25px; }
        .orb {
          width:75px;height:75px;margin:0 auto 18px;
          display:grid;place-items:center;border-radius:25px;
          font-size:36px;
          background:linear-gradient(135deg,#326fff,#983cff);
          box-shadow:0 0 40px #6b48ff66;
        }
        .welcome h1 { font-size:30px; margin:8px 0; }
        .welcome p { color:#a6aed0; font-size:14px; }
        .messages {
          display:flex; flex-direction:column;
          gap:17px; padding-bottom:20px;
        }
        .message {
          max-width:88%; padding:14px 16px;
          border-radius:17px; line-height:1.6;
          white-space:pre-wrap; overflow-wrap:anywhere;
          font-size:14px;
        }
        .user {
          align-self:flex-end;
          background:linear-gradient(135deg,#385eea,#7845d8);
          border-bottom-right-radius:4px;
        }
        .assistant {
          align-self:flex-start;
          background:#171d38; border:1px solid #343d68;
          border-bottom-left-radius:4px;
        }
        .input-area {
          background:#141a32; border:1px solid #414b7c;
          border-radius:19px; padding:12px;
          box-shadow:0 0 25px #3432a322;
        }
        .input-area textarea {
          width:100%; resize:none; min-height:55px;
          background:transparent; border:0; outline:none;
          color:white; font-size:15px;
          font-family:Arial; padding:8px;
        }
        .input-area textarea::placeholder { color:#8791b2; }
        .controls {
          display:flex; justify-content:space-between;
          align-items:center; gap:8px;
        }
        .controls select {
          background:#222b4a; color:white;
          border:1px solid #46517c; border-radius:9px;
          padding:9px; max-width:145px;
        }
        .send {
          background:linear-gradient(135deg,#397cff,#963fff);
          border:0; border-radius:11px;
          color:white; padding:11px 20px;
          font-weight:bold; cursor:pointer;
        }
        .send:disabled { opacity:.5; }
        .footer { text-align:center; color:#7782a9; font-size:11px; padding:15px 5px; }
        @media(max-width:480px) {
          .welcome h1 { font-size:25px; }
          .main { padding:20px 12px; }
          .message { max-width:94%; }
        }
      `}</style>

      <header className="top">
        <div className="brand">
          <div className="logo">✦</div>
          <div>
            <h2>ONE AI</h2>
            <small>YOUR INTELLIGENT ASSISTANT</small>
          </div>
        </div>
        <button className="new-btn" onClick={newChat}>
          + New Chat
        </button>
      </header>

      <main className="main">
        {messages.length === 0 && (
          <div className="welcome">
            <div className="orb">✦</div>
            <h1>Welcome to ONE AI</h1>
            <p>One AI. Ten Languages. Endless Possibilities.</p>
          </div>
        )}

        <div className="messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
              {msg.text}
            </div>
          ))}
          {loading && (
            <div className="message assistant">
              ONE AI is thinking...
            </div>
          )}
        </div>

        <div className="input-area">
          <textarea
            placeholder="Ask ONE AI anything..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
          />
          <div className="controls">
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
            >
              {languages.map(lang => (
                <option key={lang}>{lang}</option>
              ))}
            </select>
            <button
              className="send"
              onClick={sendMessage}
              disabled={loading || !input.trim()}
            >
              {loading ? "..." : "Send ↑"}
            </button>
          </div>
        </div>

        <div className="footer">
          ONE AI • Built with React & Cloudflare
        </div>
      </main>
    </div>
  );
}
