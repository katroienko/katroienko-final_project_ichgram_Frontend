import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../Modal/Modal";
import styles from "./MyPosts.module.css";

import { getCurrentUserPosts, likePost, addComment, deleteComment, updatePost, deletePost } from "../../../redux/posts/posts-thunks";
import { selectMyPosts, selectPostsLoading } from "../../../redux/posts/posts-selectors";
import { selectIsAuthenticated, selectUser, selectProfile } from "../../../redux/auth/auth-selectors";

export default function MyPosts() {
  const dispatch = useDispatch();
  const posts = useSelector(selectMyPosts);
  const loading = useSelector(selectPostsLoading);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const currentUser = useSelector(selectUser);
  const profileData = useSelector(selectProfile);

  const [active, setActive] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [showPostMenu, setShowPostMenu] = useState(false);
  const [editingPost, setEditingPost] = useState(false);
  const [editCaption, setEditCaption] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getCurrentUserPosts());
    }
  }, [dispatch, isAuthenticated]);

  const handleLike = async (postId) => {
    if (isAuthenticated) {
      try {
        const result = await dispatch(likePost(postId)).unwrap();
        if (active && active._id === postId) {
          setActive(result);
        }
      } catch (error) {
        console.error('Failed to like post:', error);
      }
    }
  };

  const handleAddComment = async (postId) => {
    if (isAuthenticated && commentText.trim()) {
      try {
        const result = await dispatch(addComment({ postId, payload: { text: commentText } })).unwrap();
        setCommentText("");
        if (active && active._id === postId) {
          setActive({
            ...active,
            comments: [...(active.comments || []), result.comment]
          });
        }
      } catch (error) {
        console.error('Failed to add comment:', error);
      }
    }
  };

  const handleDeleteComment = async (commentId, postId) => {
    if (isAuthenticated) {
      try {
        await dispatch(deleteComment({ commentId, postId })).unwrap();
        if (active && active._id === postId) {
          setActive({
            ...active,
            comments: active.comments.filter(c => c._id !== commentId)
          });
        }
      } catch (error) {
        console.error('Failed to delete comment:', error);
      }
    }
  };

  const isLikedByUser = (post) => {
    return currentUser && post.likes && post.likes.includes(currentUser._id);
  };

  const handleShowPostMenu = (post) => {
    setShowPostMenu(true);
    setEditCaption(post.caption);
  };

  const handleEditPost = async () => {
    if (active && editCaption.trim()) {
      await dispatch(updatePost({
        postId: active._id,
        payload: { caption: editCaption }
      }));
      // Оновлюємо активний пост
      const updatedPost = posts.find(p => p._id === active._id);
      if (updatedPost) {
        setActive({ ...updatedPost, caption: editCaption });
      }
      setEditingPost(false);
      setShowPostMenu(false);
    }
  };

  const handleDeletePost = async () => {
    if (active && window.confirm('Are you sure you want to delete this post?')) {
      await dispatch(deletePost(active._id));
      setActive(null);
      setShowPostMenu(false);
    }
  };

  const canEditPost = (post) => {
    console.log('Full currentUser object:', currentUser);

    if (!currentUser || !post.author) return false;

    // Перевіряємо всі можливі поля для userId
    const possibleUserIds = [
      currentUser._id,
      currentUser.id,
      currentUser.user?._id,
      currentUser.user?.id,
      // Якщо це є вкладені об'єкти
      ...Object.values(currentUser).filter(val =>
        typeof val === 'object' && val !== null && (val._id || val.id)
      ).map(obj => obj._id || obj.id)
    ].filter(Boolean);

    const authorId = post.author?._id || post.author?.id || post.author;

    console.log('Possible user IDs:', possibleUserIds);
    console.log('Author ID:', authorId);

    const isMatch = possibleUserIds.some(userId => String(userId) === String(authorId));
    console.log('Is match:', isMatch);

    return isMatch;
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

      <Modal isOpen={!!active} onClose={() => setActive(null)} showCloseButton={false}>
        {active && (
          <div className={styles.igModalShell}>
            <div className={styles.igViewer}>
              <img src={active.image} alt={active.caption} />
            </div>

            <aside className={styles.igSidebar}>
              <header className={styles.igHeader}>
                <img className={styles.igAvatar} src={profileData.photo || "/avatar.jpg"} alt="" />
                <div className={styles.igAuthorBlock}>
                  <div className={styles.igAuthor}>
                    {active.author?.fullName || active.author?.username}
                  </div>
                  <div className={styles.igMeta}>
                    {new Date(active.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className={styles.headerActions}>
                  {canEditPost(active) && (
                    <button
                      className={styles.igMore}
                      aria-label="More"
                      onClick={() => handleShowPostMenu(active)}
                    >
                      ⋯
                    </button>
                  )}
                  <button
                    className={styles.closeButton}
                    onClick={() => setActive(null)}
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
              </header>

              <div className={styles.igComments}>
                {editingPost ? (
                  <div className={styles.editForm}>
                    <textarea
                      value={editCaption}
                      onChange={(e) => setEditCaption(e.target.value)}
                      className={styles.editTextarea}
                      placeholder="Edit your caption..."
                    />
                    <div className={styles.editButtons}>
                      <button
                        onClick={() => {
                          setEditingPost(false);
                          setShowPostMenu(false);
                        }}
                        className={styles.cancelBtn}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleEditPost}
                        className={styles.saveBtn}
                        disabled={!editCaption.trim()}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className={styles.igCaption}>
                    <b>{active.author?.fullName || active.author?.username}</b> {active.caption}
                  </p>
                )}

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
                {/* <div className={styles.igTime}>
                  {new Date(active.createdAt).toLocaleDateString()}
                </div> */}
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

      {/* Post Menu Modal */}
      <Modal
        isOpen={showPostMenu}
        onClose={() => setShowPostMenu(false)}
        showCloseButton={false}
        customModalStyle={{
          width: 'auto',
          height: 'auto',
          maxWidth: '400px',
          maxHeight: '80vh'
        }}
      >
        <div className={styles.postMenu}>
          <button
            onClick={handleDeletePost}
            className={styles.menuButton + ' ' + styles.deleteButton}
          >
            Delete
          </button>
          <button
            onClick={() => {
              setEditingPost(true);
              setShowPostMenu(false);
            }}
            className={styles.menuButton}
          >
            Edit
          </button>
          <button
            onClick={() => setShowPostMenu(false)}
            className={styles.menuButton}
          >
            Go to post
          </button>
          <button
            onClick={() => setShowPostMenu(false)}
            className={styles.menuButton}
          >
            Copy link
          </button>
          <button
            onClick={() => setShowPostMenu(false)}
            className={styles.menuButton}
          >
            Cancel
          </button>
        </div>
      </Modal>

    </>
  );
}


