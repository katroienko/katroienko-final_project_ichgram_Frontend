import { useState } from 'react';

import styles from './PostCard2.module.css'


function PostCard2({post}) {
const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(prev => prev - 1);
    } else {
      setLikeCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleBookmark = () => {
    // Bookmark functionality
  };

  return (
    <article className={styles.postCard}>
      <div className={styles.postHeader}>
        <div className={styles.userInfo}>
          <img
            src={post.user.avatar}
            alt={`${post.user.name}'s avatar`}
            className={styles.avatar}
          />
          <div className={styles.userDetails}>
            <span className={styles.username}>
              {post.user.name}
              {post.user.verified && <span className={styles.verified}>✓</span>}
            </span>
            <span className={styles.timestamp}>{post.timestamp}</span>
          </div>
        </div>
        <button className={styles.moreButton}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="1" fill="currentColor" />
            <circle cx="12" cy="5" r="1" fill="currentColor" />
            <circle cx="12" cy="19" r="1" fill="currentColor" />
          </svg>
        </button>
      </div>

      <div className={styles.postImage}>
        <img src={post.image} alt="Post content" />
      </div>

      <div className={styles.postActions}>
        <div className={styles.leftActions}>
          <button
            className={`${styles.actionButton} ${isLiked ? styles.liked : ''}`}
            onClick={handleLike}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                fill={isLiked ? "#ff3040" : "none"}
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </button>
          <button className={styles.actionButton}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <button className={styles.actionButton}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" stroke="currentColor" strokeWidth="2" />
              <path d="M16 6l-4-4-4 4" stroke="currentColor" strokeWidth="2" />
              <path d="M12 2v15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
        <button className={styles.actionButton} onClick={handleBookmark}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>

      <div className={styles.postStats}>
        <span className={styles.likes}>{likeCount.toLocaleString()} likes</span>
        <span className={styles.comments}>
          View all {post.comments} comments
        </span>
      </div>
    </article>
  )
}

export default PostCard2