import Login from "../../modules/Login/Login";
import PageLayout from "../../shared/components/PageLayout/PageLayout";
import frame from '../../assets/pictures/Frame.png'
import styles from "./LoginPage.module.css"

const LoginPage = () => {
  return (
    <PageLayout title="Login page" description="Login page">
      <div className={styles.wrapperLogin}>
        <div >
          <img src={frame} alt="Frame" />
        </div>
        <Login />
      </div>

    </PageLayout>

  );
};

export default LoginPage;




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
