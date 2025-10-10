import { useEffect, useRef } from "react";

function MessageList({ messages, currentUserId, selectedUser, currentUserProfile, styles }) {
  const messagesEndRef = useRef(null);

  console.log(styles);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className={styles.mainChat}>
        <div className={styles.imgBig}>
          <img
            src={selectedUser.profile?.photo || "/avatarBig.jpg"}
            alt={selectedUser.username}
          />
        </div>
        <p>{selectedUser.username}</p>
        <p><span>{selectedUser.username} ICHgram</span></p>
        <button className={styles.buttonGrey}>View profile</button>
        <div className={styles.time}>Start your conversation</div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
      {messages.map((message) => {
        const isOwnMessage = message.sender._id === currentUserId || message.sender === currentUserId;

        if (isOwnMessage) {
          return (
            <div key={message._id} className={styles.chatCartMessageBlue}>
              <div className={styles.boxMessageBlue}>
                {message.text}
              </div>
              <div className={styles.imgSmall}>
                <img
                  src={currentUserProfile?.photo || "/messages/ichChat.jpg"}
                  alt="avatar"
                />
              </div>
            </div>
          );
        } else {
          return (
            <div key={message._id} className={styles.chatCartMessage}>
              <div className={styles.imgSmall}>
                <img
                  src={message.sender?.profile?.photo || "/imgSmall.jpg"}
                  alt={message.sender?.username || "User"}
                />
              </div>
              <div className={styles.boxMessage}>
                {message.text}
              </div>
            </div>
          );
        }
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default MessageList;
