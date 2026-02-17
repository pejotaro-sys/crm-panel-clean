import { useState } from "react";
import "./ChatView.css";

function ChatView() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hola, ¿cómo puedo ayudarte?", type: "in" },
    { id: 2, text: "Necesito información sobre un producto", type: "out" },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;

    setMessages([
      ...messages,
      { id: Date.now(), text: input, type: "out" }
    ]);

    setInput("");
  };

  return (
    <div className="chat-container">

      {/* Mensajes */}
      <div className="chat-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={msg.type === "out" ? "message-out" : "message-in"}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="chat-input-area">
        <input
          className="chat-input"
          placeholder="Escribe un mensaje..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="chat-send-btn" onClick={sendMessage}>
          Enviar
        </button>
      </div>
    </div>
  );
}

export default ChatView;
