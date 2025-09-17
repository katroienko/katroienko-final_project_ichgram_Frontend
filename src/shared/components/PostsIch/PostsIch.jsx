import { useState } from "react";
import Modal from '../Modal/Modal'
import styles from "./PostsIch.module.css";

const  posts= [
  { id: 1, src: "postsIch/1.jpg", author: "ichgram", date: "2d", caption: "Осінній вайб 🍁" },
  { id: 2, src: "postsIch/2.jpg", author: "ichgram", date: "1d", caption: "Код і кава ☕" },
  { id: 3, src: "postsIch/3.jpg", author: "ichgram", date: "now", caption: "Meetup у Мюнхені" },
  { id: 4, src: "postsIch/4.jpg", author: "ichgram", date: "3d", caption: "Weekend ride 🚲" },
  { id: 5, src: "postsIch/5.jpg", author: "ichgram", date: "5d", caption: "Вечірні вогні" },
  { id: 6, src: "postsIch/6.jpg", author: "ichgram", date: "1w", caption: "Study mode 📚" },
];

function PostsIch() {
  const [active, setActive] = useState(null);
  
    return (
      <>
        <div className={styles.interstsGalleryWrapper}>
          {posts.map(p => (
            <figure key={p.id} className={styles.card} onClick={() => setActive(p)}>
              <img src={p.src} alt={p.caption} />
            </figure>
          ))}
        </div>
  
        <Modal isOpen={!!active} onClose={() => setActive(null)}>
          {active && (
            <div className={styles.igModalShell}>
              <div className={styles.igViewer}>
                <img src={active.src} alt={active.caption} />
              </div>
  
              <aside className={styles.igSidebar}>
                <header className={styles.igHeader}>
                  <img className={styles.igAvatar} src="/avatar.jpg" alt="" />
                  <div className={styles.igAuthorBlock}>
                    <div className={styles.igAuthor}>{active.author}</div>
                    <div className={styles.igMeta}>1d • Munich</div>
                  </div>
                  <button className={styles.igFollow}>Follow</button>
                  <button className={styles.igMore} aria-label="More">⋯</button>
                </header>
  
                <div className={styles.igComments}>
                  <p className={styles.igCaption}>
                    <b>{active.author}</b> {active.caption}
                  </p>
                  {/* тут можуть бути коментарі */}
                </div>
  
                <footer className={styles.igFooter}>
                  <div className={styles.igActions}>
                    <button>♡</button>
                    <button>💬</button>
                    <button>⤴</button>
                    <button className={styles.igSave}>⤓</button>
                  </div>
                  <div className={styles.igLikes}>25 likes</div>
                  <div className={styles.igTime}>1 day ago</div>
                  <div className={styles.igAddComment}>
                    <input placeholder="Add a comment…" />
                    <button className={styles.igPostBtn}>Post</button>
                  </div>
                </footer>
              </aside>
            </div>
          )}
        </Modal>
  
      </>
    );
}

export default PostsIch;







// import styles from './PostsIch.module.css'



// function PostsIch() {
//     return (
//         <div className={styles.interstsGalleryWrapper}>
//             <figure className={styles.card}>
//                 <img src="postsIch/1.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="postsIch/2.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="postsIch/3.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="postsIch/4.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="postsIch/5.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="postsIch/6.jpg" alt="" />
//             </figure>
//         </div>
//     )
// }

// export default PostsIch