import PageLayout from "../../shared/components/PageLayout/PageLayout"
import Sidebar from "../../shared/components/Sidebar/Sidebar"
import InterestsGalery from "../../shared/components/InterestsGalery/InterestsGalery"
import InterestsGalery2 from "../../shared/components/InterestsGalery2/InterestsGalery2"
import styles from './InterestPage.module.css'

function InterestPage() {
    return (
        <PageLayout title="Page of interests" description="intersts page">
            <Sidebar />
            <div className={styles.interstWrapper}>
                <InterestsGalery2 />
                {/* <InterestsGalery /> */}
            </div>
         </PageLayout >
    )
}

export default InterestPage