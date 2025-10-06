import backendInstance from "./instance";

const messagesApi = {
  // Отримати всі розмови користувача
  getConversations: () => backendInstance.get("/messages/conversations"),

  // Отримати розмову з конкретним користувачем
  getConversation: (userId) => backendInstance.get(`/messages/conversation/${userId}`),

  // Надіслати повідомлення (REST API - для надійності)
  sendMessage: (payload) => backendInstance.post("/messages", payload),

  // Позначити повідомлення як прочитане
  markAsRead: (messageId) => backendInstance.put(`/messages/${messageId}/read`),

  // Позначити всю розмову як прочитану
  markConversationAsRead: (userId) => backendInstance.put(`/messages/conversation/${userId}/read`),
};

export default messagesApi;
