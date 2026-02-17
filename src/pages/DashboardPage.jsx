import "./Dashboard.css";
import { useState } from "react";
import ConversationsList from "../components/ConversationsList";
import ChatWindow from "../components/ChatWindow";

function DashboardPage() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-title">Panel</div>

        <div className="sidebar-item">Conversaciones</div>
        <div className="sidebar-item">Clientes</div>
        <div className="sidebar-item">Reportes</div>
        <div className="sidebar-item">Configuración</div>
      </div>

      {/* MAIN AREA */}
      <div className="main-content">

        {/* HEADER */}
        <div className="header">
          Bienvenido, Javier
        </div>

        {/* CONTENT: Conversaciones + Chat */}
        <div className="content-area" style={{ display: "flex", gap: "20px" }}>
          
          {/* LISTA DE CONVERSACIONES */}
          <div style={{ width: "30%" }}>
            <ConversationsList onSelect={setSelectedId} />
          </div>

          {/* CHAT */}
          <div style={{ flex: 1 }}>
            {selectedId ? (
              <ChatWindow conversationId={selectedId} />
            ) : (
              <div style={{ padding: "20px", color: "#777" }}>
                Selecciona una conversación para comenzar
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
