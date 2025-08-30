import { useState, useEffect } from 'react';
import PageLayout from '../../shared/components/PageLayout/PageLayout';
import Sidebar from './components/Sidebar/Sidebar1';
import PostCard from './components/PostCard/PostCard';
import styles from './MainPage.module.css';

const MainPage = () => {
  const [posts] = useState([
    {
      id: 1,
      image: '/api/placeholder/300/400',
      user: {
        avatar: '/api/placeholder/40/40',
        name: 'john_doe',
        verified: false
      },
      likes: 142,
      comments: 8,
      timestamp: '2h'
    },
    {
      id: 2,
      image: '/api/placeholder/300/400',
      user: {
        avatar: '/api/placeholder/40/40',
        name: 'nature_lover',
        verified: true
      },
      likes: 89,
      comments: 12,
      timestamp: '4h'
    },
    {
      id: 3,
      image: '/api/placeholder/300/400',
      user: {
        avatar: '/api/placeholder/40/40',
        name: 'photo_artist',
        verified: false
      },
      likes: 256,
      comments: 23,
      timestamp: '1d'
    },
    {
      id: 4,
      image: '/api/placeholder/300/400',
      user: {
        avatar: '/api/placeholder/40/40',
        name: 'travel_gram',
        verified: true
      },
      likes: 178,
      comments: 15,
      timestamp: '2d'
    }
  ]);

  return (
    <PageLayout title="Main" description="Main feed page">
      <div className={styles.container}>
        <div>
          <Sidebar />
        </div>
        <main className={styles.mainContent}>
          <div className={styles.postsGrid}>
            {posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <div className={styles.endMessage}>
            <div className={styles.endIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p>You've seen all the updates</p>
            <div className={styles.archiveLinks}>
              <a href="#stories">Stories</a>
              <a href="#reels">Reels</a>
              <a href="#explore">Explore</a>
              <a href="#suggestions">Suggestions</a>
              <a href="#notifications">Notifications</a>
              <a href="#tags">Tags</a>
            </div>
          </div>
        </main>
      </div>
    </PageLayout>
  );
};

export default MainPage;