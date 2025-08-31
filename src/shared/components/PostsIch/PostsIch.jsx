import styles from './PostsIch.module.css'



function PostsIch() {
    return (
        <div className={styles.interstsGalleryWrapper}>
            <figure className={styles.card}>
                <img src="postsIch/1.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="postsIch/2.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="postsIch/3.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="postsIch/4.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="postsIch/5.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="postsIch/6.jpg" alt="" />
            </figure>
        </div>
    )
}

export default PostsIch