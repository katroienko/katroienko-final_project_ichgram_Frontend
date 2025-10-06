import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { selectUser } from "../../../redux/auth/auth-selectors";
import usersApi from "../../api/users-api";
import styles from "./UsersList.module.css";

function UsersList({ onUserSelect, selectedUserId }) {
  const currentUser = useSelector(selectUser);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await usersApi.getAllUsers();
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

  if (loading) {
    return <div className={styles.loading}>Loading users...</div>;
  }

  return (
    <div className={styles.usersList}>
      {users.map(user => (
        <div
          key={user._id}
          className={`${styles.userCard} ${selectedUserId === user._id ? styles.active : ''}`}
          onClick={() => onUserSelect(user)}
        >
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
      ))}
    </div>
  );
}

export default UsersList;
