import backendInstance from "./instance";

const usersApi = {
  followUser: (userId) => backendInstance.post(`/users/${userId}/follow`),

  unfollowUser: (userId) => backendInstance.delete(`/users/${userId}/follow`),
};

export default usersApi;
