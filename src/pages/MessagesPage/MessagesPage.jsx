import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import PageLayout from "../../shared/components/PageLayout/PageLayout"

import Sidebar from "../../shared/components/Sidebar/Sidebar";
import { selectProfile, selectUser } from "../../redux/auth/auth-selectors";
import usersApi from "../../shared/api/users-api";

import styles from "./MessagesPage.module.css"

function MessagesPage() {
    const profile = useSelector(selectProfile);
    const currentUser = useSelector(selectUser);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await usersApi.getAllUsers();
                // Фільтруємо поточного користувача зі списку
                const filteredUsers = data.filter(user => user._id !== currentUser?._id);
                setUsers(filteredUsers);
            } catch (error) {
                console.error('Failed to fetch users:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [currentUser]);

    return (
        <PageLayout title="Messages Page" description="MessagesPage">
            <Sidebar />
            <div className={styles.wrapper}>

                <div className={styles.messagesBar}>
                    <h1 className={styles.header}>{profile.username || "User"}</h1>

                    {loading ? (
                        <div>Loading users...</div>
                    ) : (
                        users.map(user => (
                            <div key={user._id} className={styles.messageCart}>
                                <div className={styles.img}>
                                    <img
                                        src={user.profile?.photo || "/avatarVictoria.jpg"}
                                        alt={user.username}
                                    />
                                </div>
                                <div className={styles.info}>
                                    <p><span>{user.username}</span></p>
                                    <div className={styles.messageRow}>
                                        <p>{user.fullName}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}

                </div>

                <div className={styles.messegesChat}>
                    <div className={styles.chatHeader}>
                        <div className={styles.img}><img src="/avatarVictoria.jpg" alt="avatar" />
                        </div>
                        <p>sascha</p>
                    </div>

                    <div className={styles.mainChat}>
                        <div className={styles.imgBig}><img src="avatarBig.jpg" alt="avatar" />
                        </div>
                        <p>nikita</p>
                        <p><span>sacha ICHgram</span></p>

                        <button className={styles.buttonGrey}>View profile</button>
                        <div className={styles.time}>Jun 26, 2024, 08:49 PM.</div>
                    </div>

                    <div className={styles.chatCartMessage}>
                        <div className={styles.imgSmall}><img src="/imgSmall.jpg" alt="avatar" />
                        </div>
                        <div className={styles.boxMessage}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit Seeiusmodtempor incididunt ut labore et dolore magna aliqua.
                        </div>
                    </div>

                    <div className={styles.chatCartMessageBlue}>
                        <div className={styles.imgSmall}><img src="/messages/ichChat.jpg" alt="avatar" />
                        </div>
                        <div className={styles.boxMessageBlue}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit Seeiusmodtempor incididunt ut labore et dolore magna aliqua.
                        </div>
                    </div>

                    <input type="text"  className={styles.input} placeholder="Write message"/>


                </div>


            </div>
        </PageLayout>
    )
}

export default MessagesPage;