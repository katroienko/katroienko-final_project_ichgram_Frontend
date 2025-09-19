import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import styles from "./SearchDrawer.module.css";

export default function SearchDrawer({ open, onClose }) {
  const inputRef = useRef(null);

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
            placeholder="Search..."
          />
        </div>
      </aside>
    </div>,
    document.body
  );
}
