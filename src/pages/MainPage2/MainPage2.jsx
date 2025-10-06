import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import PageLayout from '../../shared/components/PageLayout/PageLayout'
import Sidebar from '../../shared/components/Sidebar/Sidebar'
import PostCard2 from '../../shared/components/PostCard2/PostCard2'
import { getAllPosts } from '../../redux/posts/posts-thunks'
import { selectAllPosts, selectPostsLoading, selectPostsError } from '../../redux/posts/posts-selectors'

import styles from './MainPage2.module.css'



function MainPage2() {
    const dispatch = useDispatch();
    const posts = useSelector(selectAllPosts);
    const loading = useSelector(selectPostsLoading);
    const error = useSelector(selectPostsError);

    useEffect(() => {
        dispatch(getAllPosts());
    }, [dispatch]);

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
                            <PostCard2 key={post._id} post={post} />
                        ))}
                    </div>
                </main>
            </div>
        </PageLayout>
    )
}

export default MainPage2