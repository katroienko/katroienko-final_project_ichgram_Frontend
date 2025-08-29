import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <nav aria-label="Footer menu">
        <ul className={styles.menu}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/search">Search</Link></li>
          <li><Link to="/explore">Explore</Link></li>
          <li><Link to="/messages">Messages</Link></li>
          <li><Link to="/notifications">Notifications</Link></li>
          <li><Link to="/create">Create</Link></li>
        </ul>
      </nav>

      <p className={styles.copy}>© 2024 ICHgram</p>
    </footer>
  );
}
