
import PageLayout from '../../shared/components/PageLayout/PageLayout'
import Signin from '../../modules/Signin/Signin'

import styles from './SigninPage.module.css'




function SigninPage() {
    return (
        <PageLayout title="Page for sign in" description="SigninPage">
            <div className={styles.wrapperSignin}>
                <Signin />
            </div>
        </PageLayout>
    )
}

export default SigninPage
