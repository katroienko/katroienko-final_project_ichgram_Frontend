export const selectConversations = (state) => state.messages.conversations;
export const selectActiveConversation = (state) => state.messages.activeConversation;
export const selectActiveChatUserId = (state) => state.messages.activeChatUserId;
export const selectMessagesLoading = (state) => state.messages.loading;
export const selectMessagesError = (state) => state.messages.error;
export const selectUnreadMessagesCount = (state) =>
  state.messages.conversations.reduce((total, conv) => total + (conv.unreadCount || 0), 0);
