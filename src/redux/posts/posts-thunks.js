import { createAsyncThunk } from "@reduxjs/toolkit";

import postsApi from "../../shared/api/posts-api";

export const getCurrentUserPosts = createAsyncThunk(
  "posts/getCurrentUserPosts",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await postsApi.getCurrentUserPosts();
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getAllPosts = createAsyncThunk(
  "posts/getAllPosts",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await postsApi.getAllPosts();
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getUserPosts = createAsyncThunk(
  "posts/getUserPosts",
  async (userId, { rejectWithValue }) => {
    try {
      const { data } = await postsApi.getUserPosts(userId);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const createPost = createAsyncThunk(
  "posts/createPost",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await postsApi.createPost(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  "posts/updatePost",
  async ({ postId, payload }, { rejectWithValue }) => {
    try {
      const { data } = await postsApi.updatePost(postId, payload);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (postId, { rejectWithValue }) => {
    try {
      await postsApi.deletePost(postId);
      return postId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const likePost = createAsyncThunk(
  "posts/likePost",
  async (postId, { rejectWithValue }) => {
    try {
      const { data } = await postsApi.likePost(postId);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const addComment = createAsyncThunk(
  "posts/addComment",
  async ({ postId, payload }, { rejectWithValue }) => {
    try {
      const { data } = await postsApi.addComment(postId, payload);
      return { postId, comment: data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const deleteComment = createAsyncThunk(
  "posts/deleteComment",
  async ({ commentId, postId }, { rejectWithValue }) => {
    try {
      await postsApi.deleteComment(commentId);
      return { postId, commentId };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);