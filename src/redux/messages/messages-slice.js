import { createSlice } from "@reduxjs/toolkit";

import {
  getConversations,
  getConversation,
  sendMessage,
  markAsRead,
  markConversationAsRead
} from "./messages-thunks";

const initialState = {
  conversations: [],
  activeConversation: [],
  activeChatUserId: null,
  loading: false,
  error: null,
};

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    addMessageToConversation: (state, action) => {
      state.activeConversation.push(action.payload);
    },
    setActiveChatUser: (state, action) => {
      state.activeChatUserId = action.payload;
    },
    clearActiveConversation: (state) => {
      state.activeConversation = [];
      state.activeChatUserId = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getConversations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload;
      })
      .addCase(getConversations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getConversation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.activeConversation = action.payload;
      })
      .addCase(getConversation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.activeConversation.push(action.payload);
      })
      .addCase(markAsRead.fulfilled, (state, action) => {
        const updatedMessage = action.payload;
        const index = state.activeConversation.findIndex(m => m._id === updatedMessage._id);
        if (index !== -1) {
          state.activeConversation[index] = updatedMessage;
        }
      })
      .addCase(markConversationAsRead.fulfilled, (state, action) => {
        const userId = action.payload;
        state.activeConversation = state.activeConversation.map(m =>
          m.sender._id === userId ? { ...m, isRead: true } : m
        );
      });
  },
});

export const {
  clearError,
  addMessageToConversation,
  setActiveChatUser,
  clearActiveConversation
} = messagesSlice.actions;

export default messagesSlice.reducer;
