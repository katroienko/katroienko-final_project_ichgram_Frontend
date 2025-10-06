import MessageList from "../MessageList/MessageList";
import MessageInput from "../MessageInput/MessageInput";

function ChatWindow({ selectedUser, messages, onSendMessage, currentUserId, currentUserProfile, styles }) {
  if (!selectedUser) {
    return (
      <div className={styles.messegesChat}>
        <div className={styles.mainChat}>
          <div className={styles.imgBig}>
            <img src="/avatarBig.jpg" alt="avatar" />
          </div>
          <p>Select a user to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.messegesChat}>
      <div className={styles.chatHeader}>
        <div className={styles.img}>
          <img
            src={selectedUser.profile?.photo || "/avatarVictoria.jpg"}
            alt={selectedUser.username}
          />
        </div>
        <p>{selectedUser.username}</p>
      </div>

      <MessageList
        messages={messages}
        currentUserId={currentUserId}
        selectedUser={selectedUser}
        currentUserProfile={currentUserProfile}
        styles={styles}
      />

      <MessageInput
        onSendMessage={onSendMessage}
        styles={styles}
      />
    </div>
  );
}

export default ChatWindow;
