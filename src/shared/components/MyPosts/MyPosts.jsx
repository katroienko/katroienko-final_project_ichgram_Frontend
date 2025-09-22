import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../Modal/Modal";
import styles from "./MyPosts.module.css";

import { getCurrentUserPosts, likePost, addComment, deleteComment } from "../../../redux/posts/posts-thunks";
import { selectMyPosts, selectPostsLoading } from "../../../redux/posts/posts-selectors";
import { selectIsAuthenticated, selectUser } from "../../../redux/auth/auth-selectors";

export default function MyPosts() {
  const dispatch = useDispatch();
  const posts = useSelector(selectMyPosts);
  const loading = useSelector(selectPostsLoading);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentUser = useSelector(selectUser);

  const [active, setActive] = useState(null);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getCurrentUserPosts());
    }
  }, [dispatch, isAuthenticated]);

  const handleLike = async (postId) => {
    if (isAuthenticated) {
      await dispatch(likePost(postId));
      // Update the active post if it's currently displayed
      if (active && active._id === postId) {
        const updatedPost = posts.find(p => p._id === postId);
        if (updatedPost) {
          setActive(updatedPost);
        }
      }
    }
  };

  const handleAddComment = async (postId) => {
    if (isAuthenticated && commentText.trim()) {
      await dispatch(addComment({ postId, payload: { text: commentText } }));
      setCommentText("");
      // Update the active post if it's currently displayed
      if (active && active._id === postId) {
        const updatedPost = posts.find(p => p._id === postId);
        if (updatedPost) {
          setActive(updatedPost);
        }
      }
    }
  };

  const handleDeleteComment = async (commentId, postId) => {
    if (isAuthenticated) {
      await dispatch(deleteComment({ commentId, postId }));
      // Update the active post if it's currently displayed
      if (active && active._id === postId) {
        const updatedPost = posts.find(p => p._id === postId);
        if (updatedPost) {
          setActive(updatedPost);
        }
      }
    }
  };

  const isLikedByUser = (post) => {
    return currentUser && post.likes && post.likes.includes(currentUser._id);
  };

  if (loading) {
    return <div className={styles.loading}>Loading posts...</div>;
  }

  return (
    <>
      <div className={styles.interstsGalleryWrapper}>
        {posts.map(post => (
          <figure key={post._id} className={styles.card} onClick={() => setActive(post)}>
            <img src={post.image} alt={post.caption} />
          </figure>
        ))}
      </div>

      <Modal isOpen={!!active} onClose={() => setActive(null)}>
        {active && (
          <div className={styles.igModalShell}>
            <div className={styles.igViewer}>
              <img src={active.image} alt={active.caption} />
            </div>

            <aside className={styles.igSidebar}>
              <header className={styles.igHeader}>
                <img className={styles.igAvatar} src="/avatar.jpg" alt="" />
                <div className={styles.igAuthorBlock}>
                  <div className={styles.igAuthor}>
                    {active.author?.fullName || active.author?.username}
                  </div>
                  <div className={styles.igMeta}>
                    {new Date(active.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <button className={styles.igMore} aria-label="More">⋯</button>
              </header>

              <div className={styles.igComments}>
                <p className={styles.igCaption}>
                  <b>{active.author?.fullName || active.author?.username}</b> {active.caption}
                </p>

                {/* Display comments */}
                {active.comments && active.comments.length > 0 && (
                  <div className={styles.commentsList}>
                    {active.comments.map(comment => (
                      <div key={comment._id} className={styles.comment}>
                        <p>
                          <b>{comment.author?.fullName || comment.author?.username}</b> {comment.text}
                        </p>
                        {currentUser && currentUser._id === comment.author._id && (
                          <button
                            className={styles.deleteComment}
                            onClick={() => handleDeleteComment(comment._id, active._id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <footer className={styles.igFooter}>
                <div className={styles.igActions}>
                  <button
                    onClick={() => handleLike(active._id)}
                    className={isLikedByUser(active) ? styles.liked : ''}
                  >
                    {isLikedByUser(active) ? '❤️' : '♡'}
                  </button>
                  <button>💬</button>
                  <button>⤴</button>
                  <button className={styles.igSave}>⤓</button>
                </div>
                <div className={styles.igLikes}>
                  {active.likes?.length || 0} likes
                </div>
                <div className={styles.igTime}>
                  {new Date(active.createdAt).toLocaleDateString()}
                </div>
                <div className={styles.igAddComment}>
                  <input
                    placeholder="Add a comment…"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddComment(active._id)}
                  />
                  <button
                    className={styles.igPostBtn}
                    onClick={() => handleAddComment(active._id)}
                  >
                    Post
                  </button>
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