import React, { useState } from "react";
import axios from "axios";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const askQuestion = async () => {
    const res = await axios.post("http://localhost:8000/chat", {
      question,
    });

    setMessages([
      ...messages,
      { role: "user", text: question },
      { role: "bot", text: res.data.answer },
    ]);

    setQuestion("");
  };

  return (
    <div>
      <h2>Chat</h2>

      {messages.map((msg, i) => (
        <p key={i}>
          <b>{msg.role}:</b> {msg.text}
        </p>
      ))}

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button onClick={askQuestion}>Ask</button>
    </div>
  );
}

export default Chat;