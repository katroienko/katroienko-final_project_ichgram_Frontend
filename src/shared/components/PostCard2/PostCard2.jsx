import { useState, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { likePost } from '../../../redux/posts/posts-thunks';
import { followUser, unfollowUser } from '../../../redux/auth/auth-thunks';
import { selectUser } from '../../../redux/auth/auth-selectors';

import styles from './PostCard2.module.css'


function PostCard2({post}) {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectUser);
  const [isExpanded, setIsExpanded] = useState(false);

  const isFollowing = useMemo(() => {
    if (!currentUser?.following || !post.author?._id) return false;
    return currentUser.following.some(
      (id) => id === post.author._id || id._id === post.author._id
    );
  }, [currentUser?.following, post.author?._id]);

  const isOwnPost = useMemo(() => {
    return currentUser?._id === post.author?._id;
  }, [currentUser?._id, post.author?._id]);

  // Трансформуємо дані з бази до формату компонента
  const transformedPost = useMemo(() => {
    const formatTimestamp = (createdAt) => {
      const now = new Date();
      const postDate = new Date(createdAt);
      const diffMs = now - postDate;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 60) return `${diffMins}m`;
      if (diffHours < 24) return `${diffHours}h`;
      if (diffDays < 7) return `${diffDays}d`;
      return postDate.toLocaleDateString();
    };

    return {
      id: post._id || post.id,
      image: post.image,
      user: {
        avatar: post.author?.profile?.photo || post.user?.avatar || 'ichChat.jpg',
        name: post.author?.username || post.author?.fullName || post.user?.name || 'Unknown',
        verified: post.author?.verified || post.user?.verified || false
      },
      likes: post.likes?.length || post.likes || 0,
      comments: post.comments?.length || post.comments || 0,
      timestamp: post.createdAt ? formatTimestamp(post.createdAt) : post.timestamp || '0m',
      caption: post.caption
    };
  }, [post]);

  const isLiked = useMemo(() => {
    if (Array.isArray(post.likes)) {
      return post.likes.some(like => like === currentUser?._id || like._id === currentUser?._id);
    }
    return false;
  }, [post.likes, currentUser]);

  const [likeCount, setLikeCount] = useState(transformedPost.likes);

  useEffect(() => {
    setLikeCount(transformedPost.likes);
  }, [transformedPost.likes]);

  const handleLike = () => {
    if (post._id) {
      dispatch(likePost(post._id));
    } else {
      // Локальна логіка для статичних постів
      if (isLiked) {
        setLikeCount(prev => prev - 1);
      } else {
        setLikeCount(prev => prev + 1);
      }
    }
  };

  const handleBookmark = () => {
    // Bookmark functionality
  };

  const handleFollow = async () => {
    if (!currentUser || isOwnPost) return;

    try {
      if (isFollowing) {
        await dispatch(unfollowUser(post.author._id)).unwrap();
      } else {
        await dispatch(followUser(post.author._id)).unwrap();
      }
    } catch (error) {
      console.error('Error following/unfollowing user:', error);
    }
  };

  return (
    <article className={styles.postCard}>
      <div className={styles.postHeader}>
        <div className={styles.userInfo}>
          <img
            src={transformedPost.user.avatar}
            alt={`${transformedPost.user.name}'s avatar`}
            className={styles.avatar}
          />
          <div className={styles.userDetails}>
            <span className={styles.username}>
              {transformedPost.user.name}
              {transformedPost.user.verified && <span className={styles.verified}>✓</span>}
            </span>
            <span className={styles.timestamp}>{transformedPost.timestamp}</span>
          </div>
        </div>
        {!isOwnPost && currentUser && (
          <button
            className={styles.moreButton}
            onClick={handleFollow}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </button>
        )}
      </div>

      <div className={styles.postImage}>
        <img src={transformedPost.image} alt="Post content" />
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

        <div className={styles.caption}>
          <span className={styles.username}>{transformedPost.user.name}</span>
          <span className={styles.captionText}>
            {' '}
            {(() => {
              const caption = transformedPost.caption || "It's golden. Ponyboy!";
              const maxLength = 100;

              if (caption.length <= maxLength) {
                return caption;
              }

              if (isExpanded) {
                return (
                  <>
                    {caption}{' '}
                    <span
                      className={styles.more}
                      onClick={() => setIsExpanded(false)}
                    >
                      less
                    </span>
                  </>
                );
              }

              return (
                <>
                  {caption.substring(0, maxLength)}...{' '}
                  <span
                    className={styles.more}
                    onClick={() => setIsExpanded(true)}
                  >
                    more
                  </span>
                </>
              );
            })()}
          </span>
        </div>

        <span className={styles.comments}>
          View all {transformedPost.comments || 8} comments ({post.commentCount || 732})
        </span>
      </div>
    </article>
  )
}

export default PostCard2