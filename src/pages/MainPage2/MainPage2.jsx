import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import PageLayout from '../../shared/components/PageLayout/PageLayout'
import Sidebar from '../../shared/components/Sidebar/Sidebar'
import PostCard2 from '../../shared/components/PostCard2/PostCard2'
import Modal from '../../shared/components/Modal/Modal'
import { getAllPosts, likePost, addComment, deleteComment } from '../../redux/posts/posts-thunks'
import { selectAllPosts, selectPostsLoading, selectPostsError } from '../../redux/posts/posts-selectors'
import { selectUser } from '../../redux/auth/auth-selectors'

import styles from './MainPage2.module.css'
import modalStyles from '../../shared/components/MyPosts/MyPosts.module.css'


function MainPage2() {
    const dispatch = useDispatch();
    const posts = useSelector(selectAllPosts);
    const loading = useSelector(selectPostsLoading);
    const error = useSelector(selectPostsError);
    const currentUser = useSelector(selectUser);

    const [active, setActive] = useState(null);
    const [commentText, setCommentText] = useState("");

    useEffect(() => {
        dispatch(getAllPosts());
    }, [dispatch]);

    const handleLike = async (postId) => {
        if (currentUser) {
            try {
                const result = await dispatch(likePost(postId)).unwrap();
                if (active && active._id === postId) {
                    // Оновлюємо лайки активного поста
                    setActive(result);
                }
            } catch (error) {
                console.error('Failed to like post:', error);
            }
        }
    };

    const handleAddComment = async (postId) => {
        if (currentUser && commentText.trim()) {
            try {
                const result = await dispatch(addComment({ postId, payload: { text: commentText } })).unwrap();
                setCommentText("");
                if (active && active._id === postId) {
                    // Додаємо новий коментар до активного поста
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
        if (currentUser) {
            try {
                await dispatch(deleteComment({ commentId, postId })).unwrap();
                if (active && active._id === postId) {
                    // Видаляємо коментар з активного поста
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

    if (loading) {
        return (
            <PageLayout title="Main page" description="Main page">
                <div className={styles.container}>
                    <Sidebar />
                    <main className={styles.main}>
                        <div className={styles.loading}>Loading posts...</div>
                    </main>
                </div>
            </PageLayout>
        );
    }

    if (error) {
        return (
            <PageLayout title="Main page" description="Main page">
                <div className={styles.container}>
                    <Sidebar />
                    <main className={styles.main}>
                        <div className={styles.error}>Error: {error}</div>
                    </main>
                </div>
            </PageLayout>
        );
    }

    return (
        <PageLayout title="Main page" description="Main page">
            <div className={styles.container}>
                <Sidebar />
                <main className={styles.main}>
                    <div className={styles.postsGrid}>
                        {posts.map(post => (
                            <PostCard2 key={post._id} post={post} onImageClick={() => setActive(post)} />
                        ))}
                    </div>
                </main>
            </div>

            <Modal isOpen={!!active} onClose={() => setActive(null)} showCloseButton={false}>
                {active && (
                    <div className={modalStyles.igModalShell}>
                        <div className={modalStyles.igViewer}>
                            <img src={active.image} alt={active.caption} />
                        </div>

                        <aside className={modalStyles.igSidebar}>
                            <header className={modalStyles.igHeader}>
                                <img
                                    className={modalStyles.igAvatar}
                                    src={active.author?.profile?.photo || "ichChat.jpg"}
                                    alt=""
                                />
                                <div className={modalStyles.igAuthorBlock}>
                                    <div className={modalStyles.igAuthor}>
                                        {active.author?.fullName || active.author?.username}
                                    </div>
                                    <div className={modalStyles.igMeta}>
                                        {new Date(active.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className={modalStyles.headerActions}>
                                    <button
                                        className={modalStyles.closeButton}
                                        onClick={() => setActive(null)}
                                        aria-label="Close"
                                    >
                                        ✕
                                    </button>
                                </div>
                            </header>

                            <div className={modalStyles.igComments}>
                                <p className={modalStyles.igCaption}>
                                    <b>{active.author?.fullName || active.author?.username}</b> {active.caption}
                                </p>

                                {active.comments && active.comments.length > 0 && (
                                    <div className={modalStyles.commentsList}>
                                        {active.comments.map(comment => (
                                            <div key={comment._id} className={modalStyles.comment}>
                                                <p>
                                                    <b>{comment.author?.fullName || comment.author?.username}</b> {comment.text}
                                                </p>
                                                {currentUser && currentUser._id === comment.author._id && (
                                                    <button
                                                        className={modalStyles.deleteComment}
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

                            <footer className={modalStyles.igFooter}>
                                <div className={modalStyles.igActions}>
                                    <button
                                        onClick={() => handleLike(active._id)}
                                        className={isLikedByUser(active) ? modalStyles.liked : ''}
                                    >
                                        {isLikedByUser(active) ? '❤️' : '♡'}
                                    </button>
                                    <button>💬</button>
                                    <button>⤴</button>
                                    <button className={modalStyles.igSave}>⤓</button>
                                </div>
                                <div className={modalStyles.igLikes}>
                                    {active.likes?.length || 0} likes
                                </div>
                                {/* <div className={modalStyles.igTime}>
                                    {new Date(active.createdAt).toLocaleDateString()}
                                </div> */}
                                <div className={modalStyles.igAddComment}>
                                    <input
                                        placeholder="Add a comment…"
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleAddComment(active._id)}
                                    />
                                    <button
                                        className={modalStyles.igPostBtn}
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
        </PageLayout>
    )
}

export default MainPage2