import "./ConversationList.css";

function ConversationList() {
  const conversations = [
    {
      id: 1,
      name: "Cliente 1",
      lastMessage: "Hola, necesito información",
      time: "10:24",
    },
    {
      id: 2,
      name: "Cliente 2",
      lastMessage: "Gracias por la respuesta",
      time: "09:10",
    },
    {
      id: 3,
      name: "Cliente 3",
      lastMessage: "¿Podemos agendar una llamada?",
      time: "Ayer",
    },
  ];

  return (
    <div className="conversation-list">
      {conversations.map((c) => (
        <div key={c.id} className="conversation-item">
          <div className="conversation-name">{c.name}</div>
          <div className="conversation-last">{c.lastMessage}</div>
          <div className="conversation-time">{c.time}</div>
        </div>
      ))}
    </div>
  );
}

export default ConversationList;
