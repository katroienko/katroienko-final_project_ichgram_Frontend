import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import styles from "./SearchDrawer.module.css";

export default function SearchDrawer({ open, onClose }) {
  const inputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Функція пошуку користувачів
  const searchUsers = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token'); // або з контексту
      const response = await fetch(`http://localhost:3000/api/users/search?query=${encodeURIComponent(query)}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const users = await response.json();
        setSearchResults(users);
      } else {
        console.error('Search failed');
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Дебаунс пошуку
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchUsers(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // Очистка результатів при закритті
  useEffect(() => {
    if (!open) {
      setSearchQuery("");
      setSearchResults([]);
    }
  }, [open]);

  // Закриваємо по ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Лочимо скрол фону та ставимо фокус на інпут
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      inputRef.current?.focus();
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  if (!open) return null;

  return ReactDOM.createPortal(
    <div className={styles.backdrop} onClick={onClose}>
      <aside
        className={styles.panel}
        onClick={(e) => e.stopPropagation()} // щоб клік всередині не закривав
      >
        <header className={styles.header}>
          <h2>Search</h2>
          <button className={styles.close} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>

        <div className={styles.body}>
          <input
            ref={inputRef}
            className={styles.input}
            type="text"
            placeholder="Search users by username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* Результати пошуку */}
          <div className={styles.results}>
            {loading && <div className={styles.loading}>Searching...</div>}

            {!loading && searchQuery && searchResults.length === 0 && (
              <div className={styles.noResults}>No users found</div>
            )}

            {!loading && searchResults.length > 0 && (
              <div className={styles.userList}>
                {searchResults.map((user) => (
                  <div key={user._id} className={styles.userItem}>
                    <div className={styles.userInfo}>
                      <div className={styles.username}>@{user.username}</div>
                      <div className={styles.fullName}>{user.fullName}</div>
                      <div className={styles.email}>{user.email}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>,
    document.body
  );
}
