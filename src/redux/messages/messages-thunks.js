import { createAsyncThunk } from "@reduxjs/toolkit";

import messagesApi from "../../shared/api/messages-api";

export const getConversations = createAsyncThunk(
  "messages/getConversations",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await messagesApi.getConversations();
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getConversation = createAsyncThunk(
  "messages/getConversation",
  async (userId, { rejectWithValue }) => {
    try {
      const { data } = await messagesApi.getConversation(userId);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const sendMessage = createAsyncThunk(
  "messages/sendMessage",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await messagesApi.sendMessage(payload);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const markAsRead = createAsyncThunk(
  "messages/markAsRead",
  async (messageId, { rejectWithValue }) => {
    try {
      const { data } = await messagesApi.markAsRead(messageId);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const markConversationAsRead = createAsyncThunk(
  "messages/markConversationAsRead",
  async (userId, { rejectWithValue }) => {
    try {
      await messagesApi.markConversationAsRead(userId);
      return userId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);
