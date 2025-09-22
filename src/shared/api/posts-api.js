import backendInstance from "./instance";

const postsApi = {
  getAllPosts: () => backendInstance.get("/posts"),

  getUserPosts: (userId) => backendInstance.get(`/posts/user/${userId}`),

  getCurrentUserPosts: () => backendInstance.get("/posts/my-posts"),

  getPostById: (postId) => backendInstance.get(`/posts/${postId}`),

  createPost: (formData) => backendInstance.post("/posts", formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),

  updatePost: (postId, payload) => backendInstance.put(`/posts/${postId}`, payload),

  deletePost: (postId) => backendInstance.delete(`/posts/${postId}`),

  likePost: (postId) => backendInstance.post(`/posts/${postId}/like`),

  addComment: (postId, payload) => backendInstance.post(`/posts/${postId}/comments`, payload),

  deleteComment: (commentId) => backendInstance.delete(`/posts/comments/${commentId}`)
};

export default postsApi;