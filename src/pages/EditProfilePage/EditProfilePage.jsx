import PageLayout from '../../shared/components/PageLayout/PageLayout'
import Sidebar from '../../shared/components/Sidebar/Sidebar'
import EditProfileForm from '../../shared/components/EditProfileForm/EditProfileForm'

import styles from './EditProfilePage.module.css'

function EditProfilePage() {
    return (
        <PageLayout title="Edit Profile Page" description="Edit Profile Page">
            <Sidebar />
            <div className= {styles.EditProfileFormWrapper}>
                <EditProfileForm />
            </div>
        </PageLayout>
    )
}

export default EditProfilePage