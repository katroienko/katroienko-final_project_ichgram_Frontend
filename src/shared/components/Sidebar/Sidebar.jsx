import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Home, Search, Compass, MessageCircle, Heart, PlusSquare, User, LogOut } from "lucide-react";
import { logout } from "../../../redux/auth/auth-thunks";
import Ichgram from "../ichgram/ichgram";
import SearchDrawer from "../SearchDrawer/SearchDrawer";
import NotificationsDrawer from "../NotificationsDrawer/NotificationsDrawer";
import Modal from "../Modal/Modal";
import AddPost from "../AddPost/AddPost";
import styles from "./Sidebar.module.css";

function Sidebar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [showAddPost, setShowAddPost] = useState(false);
  const asideRef = useRef(null);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // виставляємо --sidebar-w = фактичній ширині сайдбару
  useEffect(() => {
    const root = document.documentElement;
    const updateVar = () => {
      const w = asideRef.current?.offsetWidth || 244;
      root.style.setProperty("--sidebar-w", `${w}px`);
    };
    updateVar();
    const ro = new ResizeObserver(updateVar);
    if (asideRef.current) ro.observe(asideRef.current);
    window.addEventListener("resize", updateVar);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateVar);
    };
  }, []);

  return (
    <aside ref={asideRef} className={styles.wrapper}>
      <div><Ichgram width={97} height={55} /></div>

      <nav className={styles.menu}>
        <Link 
          className={`${styles.link} ${location.pathname === "/main2" ? styles.active : ""}`} 
          to="/main2"
        >
          <Home /> <span>Home</span>
        </Link>

        {/* Search як кнопка, щоб не переходити на сторінку */}
        <button 
          type="button" 
          className={`${styles.link} ${isSearchOpen ? styles.active : ""}`} 
          onClick={() => setIsSearchOpen(true)}
        >
          <Search /><span>Search</span>
        </button>

        <Link 
          className={`${styles.link} ${location.pathname === "/explore" ? styles.active : ""}`} 
          to="/interest"
        >
          <Compass /> <span>Explore</span>
        </Link>
        
        <Link 
          className={`${styles.link} ${location.pathname === "/messages" ? styles.active : ""}`} 
          to="/messages"
        >
          <MessageCircle /> <span>Messages</span>
        </Link>
        
        {/* Notifications як кнопка, щоб не переходити на сторінку */}
        <button
          type="button"
          className={`${styles.link} ${isNotificationsOpen ? styles.active : ""}`}
          onClick={() => setIsNotificationsOpen(true)}
        >
          <Heart /><span>Notifications</span>
        </button>

        {/* Create як кнопка, щоб відкривати модальне вікно */}
        <button
          type="button"
          className={`${styles.link} ${showAddPost ? styles.active : ""}`}
          onClick={() => setShowAddPost(true)}
        >
          <PlusSquare /> <span>Create</span>
        </button>
        
        <Link 
          className={`${styles.link} ${location.pathname === "/myprofile" ? styles.active : ""}`} 
          to="/myprofile"
        >
          <User /> <span>Profile</span>
        </Link>

        {/* нові сторінки */}
        {/* <Link className={styles.link} to="/loginforadmin"><PlusSquare /> <span>Admin login</span></Link> */}
        <Link className={styles.link} to="/login"><PlusSquare /> <span>Login</span></Link>
        <Link className={styles.link} to="/otherprofile"><PlusSquare /> <span>Other profile</span></Link>
        <Link className={styles.link} to="/editporfile"><PlusSquare /> <span>Edit profile</span></Link>
        <Link className={styles.link} to="/donate"><PlusSquare /> <span>Donate</span></Link>

        {/* Logout button */}
        <button
          type="button"
          className={styles.link}
          onClick={handleLogout}
        >
          <LogOut /> <span>Logout</span>
        </button>
      </nav>

      <SearchDrawer open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <NotificationsDrawer open={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />

      <Modal isOpen={showAddPost} onClose={() => setShowAddPost(false)} showCloseButton={true}>
        <AddPost onClose={() => setShowAddPost(false)} />
      </Modal>
    </aside>
  );
}
export default Sidebar;




// import { Link } from 'react-router-dom'

// import styles from  './Sidebar.module.css'


// function Sidebar() {
//   return (
//     <div>
//       <nav className={styles.wrapperLink}>
//         <Link className={styles.sidebar} to="/">Home</Link>
//         <Link className={styles.sidebar} to="/">Sarch</Link>
//         <Link className={styles.sidebar} to="/">Explore</Link>
//         <Link className={styles.sidebar} to="/">Messages</Link>
//         <Link className={styles.sidebar} to="/">Notificatins</Link>
//         <Link className={styles.sidebar} to="/">Create</Link>
//         <Link className={styles.sidebar} to="/">Profile</Link>
//        </nav>
//     </div>
//   )
// }

// export default Sidebar