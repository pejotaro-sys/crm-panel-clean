const API_URL = "http://localhost:4000";

async function getConversations() {
  const res = await fetch(`${API_URL}/conversations`);
  return res.json();
}

async function getMessages(conversationId) {
  const res = await fetch(`${API_URL}/messages/${conversationId}`);
  return res.json();
}

export default {
  getConversations,
  getMessages
};

