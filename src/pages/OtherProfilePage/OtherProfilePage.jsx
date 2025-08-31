import PageLayout from '../../shared/components/PageLayout/PageLayout'
import Sidebar from '../../shared/components/Sidebar/Sidebar'
import PostsIch from '../../shared/components/PostsIch/PostsIch'

import styles from './OtherProfilePage.module.css'

function OtherProfilePage() {
    return (
        <PageLayout title="other profile" description="other profile">
            <Sidebar />
            <div>
                <div className={styles.infoWrapper}>info</div>
                <PostsIch />
            </div>
        </PageLayout>
    )
}

export default OtherProfilePage