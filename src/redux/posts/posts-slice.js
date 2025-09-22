import { createSlice } from "@reduxjs/toolkit";

import {
  getCurrentUserPosts,
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
  likePost,
  addComment,
  deleteComment
} from "./posts-thunks";

const initialState = {
  myPosts: [],
  allPosts: [],
  loading: false,
  error: null,
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCurrentUserPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentUserPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts = action.payload;
      })
      .addCase(getCurrentUserPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getAllPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.allPosts = action.payload;
      })
      .addCase(getAllPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts.unshift(action.payload);
        state.allPosts.unshift(action.payload);
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const updatedPost = action.payload;
        const myPostIndex = state.myPosts.findIndex(post => post._id === updatedPost._id);
        const allPostIndex = state.allPosts.findIndex(post => post._id === updatedPost._id);

        if (myPostIndex !== -1) {
          state.myPosts[myPostIndex] = updatedPost;
        }
        if (allPostIndex !== -1) {
          state.allPosts[allPostIndex] = updatedPost;
        }
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        const postId = action.payload;
        state.myPosts = state.myPosts.filter(post => post._id !== postId);
        state.allPosts = state.allPosts.filter(post => post._id !== postId);
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const updatedPost = action.payload;
        const myPostIndex = state.myPosts.findIndex(post => post._id === updatedPost._id);
        const allPostIndex = state.allPosts.findIndex(post => post._id === updatedPost._id);

        if (myPostIndex !== -1) {
          state.myPosts[myPostIndex] = updatedPost;
        }
        if (allPostIndex !== -1) {
          state.allPosts[allPostIndex] = updatedPost;
        }
      })
      .addCase(addComment.fulfilled, (state, action) => {
        const { postId, comment } = action.payload;
        const myPostIndex = state.myPosts.findIndex(post => post._id === postId);
        const allPostIndex = state.allPosts.findIndex(post => post._id === postId);

        if (myPostIndex !== -1) {
          state.myPosts[myPostIndex].comments.push(comment);
        }
        if (allPostIndex !== -1) {
          state.allPosts[allPostIndex].comments.push(comment);
        }
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        const { postId, commentId } = action.payload;
        const myPostIndex = state.myPosts.findIndex(post => post._id === postId);
        const allPostIndex = state.allPosts.findIndex(post => post._id === postId);

        if (myPostIndex !== -1) {
          state.myPosts[myPostIndex].comments = state.myPosts[myPostIndex].comments.filter(
            comment => comment._id !== commentId
          );
        }
        if (allPostIndex !== -1) {
          state.allPosts[allPostIndex].comments = state.allPosts[allPostIndex].comments.filter(
            comment => comment._id !== commentId
          );
        }
      });
  },
});

export const { clearError } = postsSlice.actions;
export default postsSlice.reducer;