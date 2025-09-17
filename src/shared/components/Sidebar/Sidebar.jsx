import { Link } from "react-router-dom";
import { Home, Search, Compass, MessageCircle, Heart, PlusSquare, User } from "lucide-react";
import Ichgram from "../ichgram/ichgram";
// import MainPage from "../../../pages/MainPage/MainPage";

import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.wrapper}>
      <div>
        <Ichgram width={97} height={55} />
      </div>

      <nav className={styles.menu}>
        <Link className={styles.link} to="/main2"><Home /> <span>Home</span></Link>
        <Link className={styles.link} to="/search"><Search /> <span>Search</span></Link>
        <Link className={styles.link} to="/explore"><Compass /> <span>Explore</span></Link>
        <Link className={styles.link} to="/messages"><MessageCircle /> <span>Messages</span></Link>
        <Link className={styles.link} to="/notifications"><Heart /> <span>Notifications</span></Link>
        <Link className={styles.link} to="/main"><PlusSquare /> <span>Create</span></Link>
        <Link className={styles.link} to="/myprofile"><User /> <span>Profile</span></Link>
        {/* нові сторінки  */}
        <Link className={styles.link} to="/loginforadmin"><PlusSquare /> <span>Admin login</span></Link>
        <Link className={styles.link} to="/login"><PlusSquare /> <span>Login</span></Link>
        <Link className={styles.link} to="/otherprofile"><PlusSquare /> <span>Other profile</span></Link>
        <Link className={styles.link} to="/editporfile"><PlusSquare /> <span>Edit profile</span></Link>
        <Link className={styles.link} to="/messages"><PlusSquare /> <span>Messages</span></Link>
        <Link className={styles.link} to="/interest"><PlusSquare /> <span>Interest</span></Link>
        <Link className={styles.link} to="/donate"><PlusSquare /> <span>Donate</span></Link>
        
      </nav>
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