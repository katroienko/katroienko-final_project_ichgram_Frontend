import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5001";

let socket = null;

export const connectSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL);

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });
  }
  return socket;
};

export const getSocket = () => {
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const joinRoom = (userId, otherUserId) => {
  if (socket) {
    socket.emit("join_room", { userId, otherUserId });
  }
};

export const sendMessage = (sender, recipient, text) => {
  if (socket) {
    socket.emit("send_message", { sender, recipient, text });
  }
};

export const onReceiveMessage = (callback) => {
  if (socket) {
    socket.on("receive_message", callback);
  }
};

export const offReceiveMessage = () => {
  if (socket) {
    socket.off("receive_message");
  }
};

export const emitTyping = (userId, otherUserId, isTyping) => {
  if (socket) {
    socket.emit("typing", { userId, otherUserId, isTyping });
  }
};

export const onUserTyping = (callback) => {
  if (socket) {
    socket.on("user_typing", callback);
  }
};

export const offUserTyping = () => {
  if (socket) {
    socket.off("user_typing");
  }
};
