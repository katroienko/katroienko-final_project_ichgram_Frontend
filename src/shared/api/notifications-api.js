import backendInstance from "./instance";

const notificationsApi = {
  getNotifications: () => backendInstance.get("/notifications"),

  markAsRead: (notificationId) => backendInstance.put(`/notifications/${notificationId}/read`),

  markAllAsRead: () => backendInstance.put("/notifications/read-all"),

  deleteNotification: (notificationId) => backendInstance.delete(`/notifications/${notificationId}`)
};

export default notificationsApi;
