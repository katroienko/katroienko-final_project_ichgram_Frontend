import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PageLayout from '../../shared/components/PageLayout/PageLayout.jsx'
import Sidebar from '../../shared/components/Sidebar/Sidebar.jsx'
import PostsIch from '../../shared/components/PostsIch/PostsIch.jsx'
import Button from '../../shared/components/Button/Button.jsx'
import MyPosts from '../../shared/components/MyPosts/MyPosts.jsx'
import Modal from '../../shared/components/Modal/Modal.jsx'
import AddPost from '../../shared/components/AddPost/AddPost.jsx'
import { selectProfile, selectUser } from '../../redux/auth/auth-selectors';
import { selectMyPosts } from '../../redux/posts/posts-selectors';
import { getProfile } from '../../redux/auth/auth-thunks';
import { getCurrentUserPosts } from '../../redux/posts/posts-thunks';

import styles from './MyProfilePage.module.css'
import { Link } from 'react-router-dom'

function MyProfilePage() {
    const [showAddPost, setShowAddPost] = useState(false);
    const dispatch = useDispatch();
    const profile = useSelector(selectProfile);
    const user = useSelector(selectUser);
    const myPosts = useSelector(selectMyPosts);

    const postsCount = myPosts?.length || 0;
    const followersCount = user?.followers?.length || 0;
    const followingCount = user?.following?.length || 0;

    useEffect(() => {
        dispatch(getProfile());
        dispatch(getCurrentUserPosts());
    }, [dispatch]);

    return (
        <PageLayout title="My Profile" description="My Profile">
            <Sidebar />

            <div className={styles.infoWrapper}>

                <div className={styles.info}>
                    <figure className={styles.UserLogo}>
                        <img src={profile.photo || "SectionButton.jpg"} alt="profile" />
                    </figure>

                    <div className={styles.infoMain}>
                        <div className={styles.infoButtons}>
                            <p>{profile.username || "Username"}</p>
                            <Button
                                className={styles.btn}
                                onClick={() => setShowAddPost(true)}
                            >
                                Add Post
                            </Button>
                            <button className={styles.btnMessage}>Message</button>
                        </div>

                        <div className={styles.infoCount}>
                            <p><span>{postsCount}</span> posts</p>
                            <p><span>{followersCount.toLocaleString()}</span> followers</p>
                            <p><span>{followingCount}</span> following</p>
                        </div>

                        <div className={styles.garaties}>
                            {profile.about && (
                                <div style={{whiteSpace: 'pre-line'}}>
                                    {profile.about}
                                </div>
                            )}
                            {profile.website && (
                                <a
                                    href={profile.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {profile.website}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <MyPosts/>

                <Modal isOpen={showAddPost} onClose={() => setShowAddPost(false)} showCloseButton={true}>
                    <AddPost onClose={() => setShowAddPost(false)} />
                </Modal>

            </div>
        </PageLayout>
    )
}

export default MyProfilePage;