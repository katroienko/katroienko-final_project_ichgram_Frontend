import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import PageLayout from "../../shared/components/PageLayout/PageLayout"

import Sidebar from "../../shared/components/Sidebar/Sidebar";
import UsersList from "../../shared/components/UsersList/UsersList";
import ChatWindow from "../../shared/components/ChatWindow/ChatWindow";
import { selectProfile, selectUser } from "../../redux/auth/auth-selectors";
import { selectActiveConversation } from "../../redux/messages/messages-selectors";
import { getConversation } from "../../redux/messages/messages-thunks";
import { addMessageToConversation, setActiveChatUser } from "../../redux/messages/messages-slice";
import { getProfile } from "../../redux/auth/auth-thunks";
import {
  connectSocket,
  disconnectSocket,
  joinRoom,
  sendMessage,
  onReceiveMessage,
  offReceiveMessage
} from "../../shared/utils/socket";

import styles from "./MessagesPage.module.css"

function MessagesPage() {
    const dispatch = useDispatch();
    const profile = useSelector(selectProfile);
    const currentUser = useSelector(selectUser);
    const messages = useSelector(selectActiveConversation);
    const [selectedUser, setSelectedUser] = useState(null);

    // Завантаження профілю при монтуванні
    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getProfile());
        }
    }, [currentUser, dispatch]);

    // Підключення Socket.io при монтуванні компонента
    useEffect(() => {
        if (currentUser?._id) {
            connectSocket();
        }

        return () => {
            offReceiveMessage();
            disconnectSocket();
        };
    }, [currentUser]);

    // Приєднання до кімнати при виборі користувача
    useEffect(() => {
        if (currentUser?._id && selectedUser?._id) {
            joinRoom(currentUser._id, selectedUser._id);

            // Завантаження історії повідомлень
            dispatch(getConversation(selectedUser._id));
        }
    }, [selectedUser, currentUser, dispatch]);

    // Слухання нових повідомлень через Socket.io
    useEffect(() => {
        onReceiveMessage((message) => {
            console.log("Received message:", message);
            dispatch(addMessageToConversation(message));
        });

        return () => {
            offReceiveMessage();
        };
    }, [dispatch]);

    const handleUserSelect = (user) => {
        setSelectedUser(user);
        dispatch(setActiveChatUser(user._id));
    };

    const handleSendMessage = (text) => {
        if (!selectedUser || !currentUser) return;

        const messageData = {
            sender: currentUser._id,
            recipient: selectedUser._id,
            text
        };

        // Відправка через Socket.io
        sendMessage(messageData.sender, messageData.recipient, messageData.text);
    };

    return (
        <PageLayout title="Messages Page" description="MessagesPage">
            <Sidebar />
            <div className={styles.wrapper}>

                <div className={styles.messagesBar}>
                    <h1 className={styles.header}>{profile.username || "User"}</h1>

                    <UsersList
                        onUserSelect={handleUserSelect}
                        selectedUserId={selectedUser?._id}
                    />
                </div>

                <ChatWindow
                    selectedUser={selectedUser}
                    messages={messages}
                    onSendMessage={handleSendMessage}
                    currentUserId={currentUser?._id}
                    currentUserProfile={profile}
                    styles={styles}
                />

            </div>
        </PageLayout>
    )
}

export default MessagesPage;