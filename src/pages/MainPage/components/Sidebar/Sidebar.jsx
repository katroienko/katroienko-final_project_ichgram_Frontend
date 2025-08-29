import { Link, useLocation } from 'react-router-dom';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/search', label: 'Search', icon: '🔍' },
    { path: '/explore', label: 'Explore', icon: '🧭' },
    { path: '/messages', label: 'Messages', icon: '💬' },
    { path: '/notifications', label: 'Notifications', icon: '🔔' },
    { path: '/create', label: 'Create', icon: '➕' },
    { path: '/profile', label: 'Profile', icon: '👤' }
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>ANAGRAM</h2>
      </div>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {menuItems.map(item => (
            <li key={item.path} className={styles.navItem}>
              <Link 
                to={item.path} 
                className={`${styles.navLink} ${location.pathname === item.path ? styles.active : ''}`}
              >
                <span className={styles.icon}>{item.icon}</span>
                <span className={styles.label}>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;