import { Link } from "react-router-dom";
import { Home, Search, Compass, MessageCircle, Heart, PlusSquare, User } from "lucide-react";
import Ichgram from "../ichgram/ichgram";
import MainPage from "../../../pages/MainPage/MainPage";

import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.wrapper}>
        <Ichgram/>
        {/* <div className={styles.title}>ichgram</div> */}
      <nav className={styles.menu}>
        <Link className={styles.link} to="/"><Home /> <span>Home</span></Link>
        <Link className={styles.link} to="/search"><Search /> <span>Search</span></Link>
        <Link className={styles.link} to="/explore"><Compass /> <span>Explore</span></Link>
        <Link className={styles.link} to="/messages"><MessageCircle /> <span>Messages</span></Link>
        <Link className={styles.link} to="/notifications"><Heart /> <span>Notifications</span></Link>
        <Link className={styles.link} to="/main"><PlusSquare /> <span>Create</span></Link>
        <Link className={styles.link} to="/profile"><User /> <span>Profile</span></Link>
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