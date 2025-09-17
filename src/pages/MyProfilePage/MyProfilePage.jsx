import PageLayout from '../../shared/components/PageLayout/PageLayout.jsx'
import Sidebar from '../../shared/components/Sidebar/Sidebar.jsx'
import PostsIch from '../../shared/components/PostsIch/PostsIch.jsx'
import Button from '../../shared/components/Button/Button.jsx'
import MyPosts from '../../shared/components/MyPosts/MyPosts.jsx'

import styles from './MyProfilePage.module.css'
import { Link } from 'react-router-dom'

function MyProfilePage() {
    return (
        <PageLayout title="other profile" description="other profile">
            <Sidebar />

            <div className={styles.infoWrapper}>

                <div className={styles.info}>
                    <figure className={styles.logoCircl}>
                        <img src="myPosts/catcode.jpg" alt="" />
                    </figure>

                    <div className={styles.infoMain}>
                        <div className={styles.infoButtons}>
                            <p>KATcode</p>
                            <Button className={styles.btn}>Follow</Button>
                            {/* <Button onClick={getGoogleLoginLink} disabled={loading}  className={styles.btn}>
                                      Login / Sign in with Google */}
                            <button className={styles.btnMessage}>Message</button>
                        </div>

                        <div className={styles.infoCount}>
                            <p><span>129</span> posts</p>
                            <p><span>9 993</span> followers</p>
                            <p><span>59</span> following</p>
                        </div>

                        <div className={styles.garaties}>
                            <p>• Гарантия помощи с трудоустройством в ведущие IT-компании</p>
                            <p>• Выпускники зарабатывают от 45к евро</p>
                            <p>БЕСПЛАТНАЯ</p>
                            <a
                                href="https://itcareerhub.de/ru"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                bit.ly/3rpiIbh
                            </a>
                        </div>
                    </div>
                </div>
             <MyPosts/>
                {/* <PostsIch /> */}
            </div>
        </PageLayout>
    )
}

export default MyProfilePage;