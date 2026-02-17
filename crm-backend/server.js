const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Datos simulados (luego los pasamos a BD)
let conversations = [
  { id: 1, name: "Cliente 1", lastMessage: "Hola, necesito info", time: "10:24" },
  { id: 2, name: "Cliente 2", lastMessage: "Gracias por la respuesta", time: "09:10" },
  { id: 3, name: "Cliente 3", lastMessage: "¿Podemos agendar una llamada?", time: "Ayer" }
];

let messages = {
  1: [
    { id: 1, text: "Hola, ¿cómo puedo ayudarte?", type: "in" },
    { id: 2, text: "Necesito información sobre un producto", type: "out" }
  ],
  2: [
    { id: 1, text: "Hola, ¿cómo estás?", type: "in" }
  ],
  3: [
    { id: 1, text: "Buenas tardes", type: "in" }
  ]
};

// ENDPOINT: obtener conversaciones
app.get("/conversations", (req, res) => {
  res.json(conversations);
});

// ENDPOINT: obtener mensajes de una conversación
app.get("/messages/:id", (req, res) => {
  const id = req.params.id;
  res.json(messages[id] || []);
});

// ENDPOINT: enviar mensaje
app.post("/messages/:id", (req, res) => {
  const id = req.params.id;
  const { text } = req.body;

  const newMessage = {
    id: Date.now(),
    text,
    type: "out"
  };

  if (!messages[id]) messages[id] = [];
  messages[id].push(newMessage);

  res.json(newMessage);
});

// Servidor
app.listen(4000, () => {
  console.log("Servidor backend corriendo en http://localhost:4000");
});
