// import Login from "../../modules/Login/Login";
import LoginForAdmin from "../../modules/LoginForAdmin/LoginForAdmin";
import PageLayout from "../../shared/components/PageLayout/PageLayout";
import frame from '../../assets/pictures/Frame.png'
import styles from "./LoginForAdminPage.module.css"


const LoginForAdminPage = () => {
  return (
    <PageLayout title="Login for Admin page" description="Login for Admin page">
      <div className={styles.wrapperLogin}>
        <div >
          <img src={frame} alt="Frame" />
        </div>
        {/* <Login /> */}
        <LoginForAdmin />
      </div>

    </PageLayout>

  );
};

export default LoginForAdminPage;




// import Stack from "@mui/material/Stack";

// import Login from "../../modules/Login/Login";

// const LoginPage = () => {
//   return (
//     <Stack
//       direction="row"
//       sx={{
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh"
//       }}
//     >
//       <Login />
//     </Stack>
//   );
// };

// export default LoginPage;
