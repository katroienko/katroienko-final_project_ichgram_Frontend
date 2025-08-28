import Login from "../../modules/Login/Login";
import PageLayout from "../../shared/components/PageLayout/PageLayout";
import frame from '../../assets/pictures/Frame.png'

const LoginPage = () => {
  return (
    <div

    >
      <PageLayout>
        <div>
          <img src={frame} alt="Frame" />
        </div>

        <Login />
      </PageLayout>
    </div>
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
