
import styles from './InterestsGalery.module.css'



function InterestsGalery() {
    return (
        <div className={styles.interstsGalleryWrapper}>
            <figure className={styles.card}>
                <img src="imgGallery/2.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="imgGallery/4.jpg" alt="" />
            </figure>
            <figure className={`${styles.card} ${styles.tall}`}>
                <img src="imgGallery/tall2.jpg" alt="" />
            </figure>
            <figure className={`${styles.card}`}>
                <img src="imgGallery/5.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="imgGallery/6.jpg" alt="" />
            </figure>
            <figure className={`${styles.card} ${styles.tall}`}>
                <img src="imgGallery/tall1.jpg" alt="" />
            </figure>
            <figure className={`${styles.card}`}>
                <img src="imgGallery/3.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="imgGallery/7.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="imgGallery/8.jpg" alt="" />
            </figure>
            <figure className={styles.card}>
                <img src="imgGallery/1.png" alt="" />
            </figure>
        </div>
    );
}

export default InterestsGalery;