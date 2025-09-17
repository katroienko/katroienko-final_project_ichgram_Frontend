import { useState } from "react";
import Modal from "../Modal/Modal";               // <-- імпорт твого компоненту
import styles from "./MyPosts.module.css";

const posts = [
  { id: 1, src: "myPosts/awsmeetup.jpg", author: "KATcode", caption: "AWS Meetup 🚀 — круті ідеї від студентів!" },
  { id: 2, src: "myPosts/44.jpg", author: "KATcode", caption: "Наш проєкт буде на Web Summit 2024 🟣" },
  { id: 3, src: "postsIch/3.jpg", author: "KATcode", caption: "Networking у Мюнхені 🌍" },
  { id: 4, src: "myPosts/google.jpg", author: "KATcode", caption: "Візит до Google Campus ✨" },
  { id: 5, src: "myPosts/google.jpg", author: "KATcode", caption: "Ще одна зустріч у Google ☕" },
  { id: 6, src: "postsIch/6.jpg", author: "KATcode", caption: "Життя студентів IT Career Hub ❤️" },
];

export default function MyPosts() {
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



// import { useState } from "react";
// import styles from "./MyPosts.module.css";

// const posts = [
//   {
//     id: 1,
//     src: "myPosts/awsmeetup.jpg",
//     author: "KATcode",
//     caption: "AWS Meetup 🚀 — круті ідеї від студентів!",
//   },
//   {
//     id: 2,
//     src: "myPosts/44.jpg",
//     author: "KATcode",
//     caption: "Наш проєкт буде на Web Summit 2024 🟣",
//   },
//   {
//     id: 3,
//     src: "postsIch/3.jpg",
//     author: "KATcode",
//     caption: "Networking у Мюнхені 🌍",
//   },
//   {
//     id: 4,
//     src: "myPosts/google.jpg",
//     author: "KATcode",
//     caption: "Візит до Google Campus ✨",
//   },
//   {
//     id: 5,
//     src: "myPosts/google.jpg",
//     author: "KATcode",
//     caption: "Ще одна зустріч у Google ☕",
//   },
//   {
//     id: 6,
//     src: "postsIch/6.jpg",
//     author: "KATcode",
//     caption: "Життя студентів IT Career Hub ❤️",
//   },
// ];

// function MyPosts() {
//   const [active, setActive] = useState(null);

//   return (
//     <>
//       <div className={styles.interstsGalleryWrapper}>
//         {posts.map((p) => (
//           <figure
//             key={p.id}
//             className={styles.card}
//             onClick={() => setActive(p)}
//           >
//             <img src={p.src} alt={p.caption} />
//           </figure>
//         ))}
//       </div>

//       {active && (
//         <div className={styles.backdrop} onClick={() => setActive(null)}>
//           <div
//             className={styles.modal}
//             onClick={(e) => e.stopPropagation()} // щоб клік всередині не закривав
//           >
//             <div className={styles.viewer}>
//               <img src={active.src} alt={active.caption} />
//             </div>
//             <aside className={styles.post}>
//               <header className={styles.postHeader}>
//                 <div className={styles.author}>{active.author}</div>
//               </header>
//               <div className={styles.postBody}>{active.caption}</div>
//             </aside>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default MyPosts;



// import styles from './MyPosts.module.css'



// function MyPosts() {
//     return (
//         <div className={styles.interstsGalleryWrapper}>
//             <figure className={styles.card}>
//                 <img src="myPosts/awsmeetup.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="myPosts/44.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="postsIch/3.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="myPosts/google.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="myPosts/google.jpg" alt="" />
//             </figure>
//             <figure className={styles.card}>
//                 <img src="postsIch/6.jpg" alt="" />
//             </figure>
//         </div>
//     )
// }

// export default MyPosts;