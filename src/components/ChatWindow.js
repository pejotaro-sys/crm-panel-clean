import { useEffect, useState } from "react";
import api from "../api.js";

/**
 * @param {{ conversationId: number }} props
 */

export default function ChatWindow({ conversationId }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (conversationId) {
      api.getMessages(conversationId).then(setMessages);

    }
  }, [conversationId]);

  return (
    <div>
      {messages.map(msg => (
        <div key={msg.id} className={msg.type === "in" ? "msg-in" : "msg-out"}>
          {msg.text}
        </div>
      ))}
    </div>
  );
}
