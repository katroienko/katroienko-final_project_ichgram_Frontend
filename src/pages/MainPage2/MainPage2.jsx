import { useState, useEffect } from 'react';

import PageLayout from '../../shared/components/PageLayout/PageLayout'
import Sidebar from '../../shared/components/Sidebar/Sidebar'
import PostCard2 from '../../shared/components/PostCard2/PostCard2'

import styles from './MainPage2.module.css'



function MainPage2() {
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
        <PageLayout title="Main page" description="Main page">

            <div className={styles.container}>
                <Sidebar />
                <main>
                    <div className={styles.postsGrid}>
                        {posts.map(post => (
                            <PostCard2 key={post.id} post={post} />
                        ))}
                    </div>
                
                </main>
            </div>
        </PageLayout>
    )
}

export default MainPage2