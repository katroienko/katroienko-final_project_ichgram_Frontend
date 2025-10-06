import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import { useDispatch, useSelector } from "react-redux";
import { getNotifications } from "../../../redux/notifications/notifications-thunks";
import { selectNotifications, selectNotificationsLoading } from "../../../redux/notifications/notifications-selectors";
import styles from "./NotificationsDrawer.module.css";

export default function NotificationsDrawer({ open, onClose }) {
  const containerRef = useRef(null);
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);
  const loading = useSelector(selectNotificationsLoading);

  // Завантажуємо notifications при відкритті
  useEffect(() => {
    if (open) {
      dispatch(getNotifications());
    }
  }, [open, dispatch]);

  // Закриваємо по ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Лочимо скрол фону
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  if (!open) return null;

  // Форматування часу
  const formatTime = (createdAt) => {
    const now = new Date();
    const notificationDate = new Date(createdAt);
    const diffMs = now - notificationDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;
    return notificationDate.toLocaleDateString();
  };

  // Форматування тексту action
  const getActionText = (type) => {
    switch (type) {
      case 'like':
        return 'liked your photo';
      case 'comment':
        return 'commented on your photo';
      case 'follow':
        return 'started following you';
      default:
        return 'interacted with you';
    }
  };

  return ReactDOM.createPortal(
    <div className={styles.backdrop} onClick={onClose}>
      <aside
        ref={containerRef}
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
      >
        <header className={styles.header}>
          <h2>Notifications</h2>
        </header>

        <div className={styles.body}>
          {loading ? (
            <div className={styles.loading}>Loading notifications...</div>
          ) : notifications.length === 0 ? (
            <div className={styles.empty}>No notifications yet</div>
          ) : (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Recent</h3>

              {notifications.map((notification) => (
                <div key={notification._id} className={styles.notificationItem}>
                  <img
                    src={notification.sender?.profile?.photo || 'ichChat.jpg'}
                    alt={`${notification.sender?.username}'s avatar`}
                    className={styles.avatar}
                  />
                  <div className={styles.content}>
                    <div className={styles.text}>
                      <span className={styles.username}>{notification.sender?.username || 'Unknown'}</span>
                      <span className={styles.action}> {getActionText(notification.type)}</span>
                      <span className={styles.time}> {formatTime(notification.createdAt)}</span>
                    </div>
                  </div>
                  {notification.post?.image && (
                    <img
                      src={notification.post.image}
                      alt="Post thumbnail"
                      className={styles.postThumbnail}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>,
    document.body
  );
}