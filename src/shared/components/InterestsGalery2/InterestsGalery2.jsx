import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Modal from '../Modal/Modal';
import { getAllPosts, likePost, addComment, deleteComment } from '../../../redux/posts/posts-thunks';
import { selectAllPosts, selectPostsLoading } from '../../../redux/posts/posts-selectors';
import { selectIsAuthenticated, selectUser } from '../../../redux/auth/auth-selectors';
import styles from './InterestsGalery2.module.css';

// Fisher-Yates shuffle algorithm
const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

function InterestsGalery2() {
    const dispatch = useDispatch();
    const posts = useSelector(selectAllPosts);
    const loading = useSelector(selectPostsLoading);
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const currentUser = useSelector(selectUser);

    const [imageLoadingStates, setImageLoadingStates] = useState({});
    const [active, setActive] = useState(null);
    const [commentText, setCommentText] = useState("");

    // Shuffle posts
    const shuffledPosts = useMemo(() => {
        return shuffleArray(posts);
    }, [posts]);

    useEffect(() => {
        dispatch(getAllPosts());
    }, [dispatch]);

    const handleImageLoad = (postId) => {
        setImageLoadingStates(prev => ({ ...prev, [postId]: true }));
    };

    const handleImageError = (postId) => {
        setImageLoadingStates(prev => ({ ...prev, [postId]: 'error' }));
    };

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

    if (loading && posts.length === 0) {
        return (
            <div className={styles.interstsGalleryWrapper}>
                <div className={styles.loadingMessage}>Loading posts...</div>
            </div>
        );
    }

    if (!loading && posts.length === 0) {
        return (
            <div className={styles.interstsGalleryWrapper}>
                <div className={styles.emptyMessage}>No posts to display yet</div>
            </div>
        );
    }

    return (
        <>
            <div className={styles.interstsGalleryWrapper}>
                {shuffledPosts.map((post) => (
                    <figure
                        key={post._id}
                        className={styles.card}
                        onClick={() => setActive(post)}
                    >
                        {!imageLoadingStates[post._id] && (
                            <div className={styles.imagePlaceholder}>
                                Loading...
                            </div>
                        )}
                        <img
                            src={post.image}
                            alt={post.caption || 'Post image'}
                            onLoad={() => handleImageLoad(post._id)}
                            onError={() => handleImageError(post._id)}
                            style={{
                                display: imageLoadingStates[post._id] === true ? 'block' : 'none'
                            }}
                        />
                        {imageLoadingStates[post._id] === 'error' && (
                            <div className={styles.imageError}>
                                Failed to load image
                            </div>
                        )}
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
                                <img className={styles.igAvatar} src={active.author?.photo || "/avatar.jpg"} alt="" />
                                <div className={styles.igAuthorBlock}>
                                    <div className={styles.igAuthor}>
                                        {active.author?.fullName || active.author?.username}
                                    </div>
                                    <div className={styles.igMeta}>
                                        {new Date(active.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className={styles.headerActions}>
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
                                <p className={styles.igCaption}>
                                    <b>{active.author?.fullName || active.author?.username}</b> {active.caption}
                                </p>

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

export default InterestsGalery2;