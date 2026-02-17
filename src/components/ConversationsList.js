import { useEffect, useState } from "react";
import api from "../api.js";

export default function ConversationsList({ onSelect }) {
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    api.getConversations().then(setConversations);
  }, []);

  return (
    <div>
      {conversations.map(conv => (
        <div key={conv.id} onClick={() => onSelect(conv.id)}>
          <h4>{conv.name}</h4>
          <p>{conv.lastMessage}</p>
          <span>{conv.time}</span>
        </div>
      ))}
    </div>
  );
}
