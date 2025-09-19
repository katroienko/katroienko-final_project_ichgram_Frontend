import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import styles from "./NotificationsDrawer.module.css";

export default function NotificationsDrawer({ open, onClose }) {
  const containerRef = useRef(null);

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

  // Фейкові дані для нотифікацій
  const notifications = [
    {
      id: 1,
      user: "john_doe",
      avatar: "/api/placeholder/40/40",
      action: "liked your photo",
      time: "2h",
      isFollowRequest: false
    },
    {
      id: 2,
      user: "nature_lover",
      avatar: "/api/placeholder/40/40", 
      action: "started following you",
      time: "4h",
      isFollowRequest: false
    },
    {
      id: 3,
      user: "photo_artist",
      avatar: "/api/placeholder/40/40",
      action: "liked your photo",
      time: "1d",
      isFollowRequest: false
    }
  ];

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
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Recent</h3>
            
            {notifications.map((notification) => (
              <div key={notification.id} className={styles.notificationItem}>
                <img 
                  src={notification.avatar} 
                  alt={`${notification.user}'s avatar`}
                  className={styles.avatar}
                />
                <div className={styles.content}>
                  <div className={styles.text}>
                    <span className={styles.username}>{notification.user}</span>
                    <span className={styles.action}> {notification.action}</span>
                    <span className={styles.time}> {notification.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>,
    document.body
  );
}