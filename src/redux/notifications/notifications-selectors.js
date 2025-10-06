export const selectNotifications = (state) => state.notifications.notifications;
export const selectNotificationsLoading = (state) => state.notifications.loading;
export const selectNotificationsError = (state) => state.notifications.error;
export const selectUnreadNotifications = (state) =>
  state.notifications.notifications.filter(n => !n.isRead);
export const selectUnreadCount = (state) =>
  state.notifications.notifications.filter(n => !n.isRead).length;
