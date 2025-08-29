import PageLayout from "../../shared/components/PageLayout/PageLayout"
import frame from '../../assets/pictures/Frame.png'
import Footer from "../../modules/Footer/Footer"

import styles from './NotFoundPage.module.css'
import Sidebar from "../../shared/components/Sidebar/Sidebar"

function NotFoundPage() {
  return (
    <PageLayout title="Page not found" description="404 page">

      <div className={styles.wrapper}>
        <Sidebar />
        <div>
          <img src={frame} alt="Frame" className={styles.img} />
        </div>
        <div className={styles.wrappertext}>
          <h1 className={styles.title}>Oops! Page Not Found (404 Error)</h1>
          <div className={styles.text} >
            We're sorry, but the page you're looking for doesn't seem to exist.
            If you typed the URL manually, please double-check the spelling.
            If you clicked on a link, it may be outdated or broken.
          </div>
        </div>

      </div>
      {/* <Footer /> */}
    </PageLayout>
  )
}

export default NotFoundPage