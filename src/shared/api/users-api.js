import backendInstance from "./instance";

const usersApi = {
  getAllUsers: () => backendInstance.get("/users"),

  followUser: (userId) => backendInstance.post(`/users/${userId}/follow`),

  unfollowUser: (userId) => backendInstance.delete(`/users/${userId}/follow`),
};

export default usersApi;
