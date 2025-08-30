import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";

import Error from "../../shared/components/Error/Error";
import LoginForm from "../Login/LoginForm/LoginForm";

import { selectAuth } from "../../redux/auth/auth-selectors";
import { login, loginWithGoogle } from "../../redux/auth/auth-thunks";
import { verifyUserApi, getGoogleLoginLinkApi } from "../../shared/api/auth-api";



const box = {
  width: "300px",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb",
  background: "#fff",
  marginLeft: 32,
};

const msg = {
  margin: "0 0 10px 0",
  padding: "8px 10px",
  borderRadius: "8px",
  fontSize: "14px",
};

const Login = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [successVerify, setSuccessVerify] = useState(false);
  const { loading, error } = useSelector(selectAuth);
  const dispatch = useDispatch();

  const verificationCode = searchParams.get("verificationCode");
  const code = searchParams.get("code");

  const getGoogleLoginLink = async () => {
    try {
      const { link } = await getGoogleLoginLinkApi();
      window.location.href = link; // редирект на Google OAuth
    } catch (err) {
      console.error(err);
    }
  };

  // верифікація email по verificationCode з query
  useEffect(() => {
    if (!verificationCode) return;

    (async () => {
      try {
        await verifyUserApi(verificationCode);
        setSuccessVerify(true);
        setSearchParams({}); // очистити query-параметри
      } catch (err) {
        console.error(err);
      }
    })();
  }, [verificationCode, setSearchParams]);

  // логін через Google по коду з query
  useEffect(() => {
    if (!code) return;

    dispatch(loginWithGoogle(code));
    setSearchParams({});
  }, [code, dispatch, setSearchParams]);

  const submitForm = (payload) => dispatch(login(payload));

  return (
    <div style={box}>
      {successVerify && (
        <div
          style={{
            ...msg,
            background: "#ecfdf5",
            border: "1px solid #10b981",
            color: "#065f46",
          }}
          role="status"
          aria-live="polite"
        >
          Email successfully verified
        </div>
      )}
      <div>
      
      <h2 style={{ textAlign: "center", margin: "0 0 12px 0" }}>
        Login to enter dashboard
      </h2>

      <LoginForm submitForm={submitForm} loading={loading} />

      <button
        type="button"
        onClick={getGoogleLoginLink}
        style={{
          width: "100%",
          marginTop: "8px",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
          background: "#f9fafb",
          cursor: "pointer",
        }}
        disabled={loading}
      >
        Login / Sign in with Google
      </button>
      <button
        type="button"
        onClick={getGoogleLoginLink}
        style={{
          width: "100%",
          marginTop: "8px",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
          background: "#f9fafb",
          cursor: "pointer",
        }}
        disabled={loading}
      >
        Sign in with email
      </button>


      {error && <Error>{error}</Error>}
      </div>
    </div>
  );
};

export default Login;





// import { useState, useEffect } from "react";
// import {useSelector, useDispatch} from "react-redux";
// import Paper from "@mui/material/Paper";
// import Typography from "@mui/material/Typography";
// import Button from "@mui/material/Button";
// import {useSearchParams} from "react-router-dom";

// import Error from "../../shared/components/Error/Error";

// import LoginForm from "./LoginForm/LoginForm";

// import { selectAuth } from "../../redux/auth/auth-selectors";
// import { login, loginWithGoogle } from "../../redux/auth/auth-thunks";
// import { verifyUserApi, getGoogleLoginLinkApi, confirmGoogleOauthApi } from "../../shared/api/auth-api";

// const Login = () => {
//   const [searchParams, setSearcParams] = useSearchParams();
//   const [successVerify, setSuccessVerify] = useState(false);
//   const {loading, error} = useSelector(selectAuth);
//   const dispatch = useDispatch();

//   const verificationCode = searchParams.get("verificationCode");
//   const code = searchParams.get("code");
  
//   const getGoogleLoginLink = async ()=> {
//     try {
//       const {link} = await getGoogleLoginLinkApi();
//       window.location.href = link;
//       // принудительний переход на другой сайт.
//           }
//     catch(error) {
//       console.log(error);
//     }
//   }

//   useEffect(()=> {
//     if(verificationCode) {
//       const fetchVerify = async()=> {
//         try {
//           await verifyUserApi(verificationCode);
//           setSuccessVerify(true);
//           setSearcParams();
//         }
//         catch(error) {
//           console.log(error);
//         }
//       }
//       fetchVerify();
//     }
//   }, [verificationCode, setSearcParams]);

//   // делаем запрос на бекенд с кодом которий пришол в урл как доп параметер.
//   useEffect(()=> {
//     if(code) {
//       dispatch(loginWithGoogle(code));
//     }
//   }, [code, dispatch]);

//   const submitForm = (payload) => dispatch(login(payload));

//   return (
//     <Paper
//       variant="outlined"
//       sx={{
//         width: "300px",
//         padding: "15px",
//         borderRadius: "10px",
//       }}
//     >
//       {successVerify && <Typography variant="4">Email successfully verified</Typography>}
//       <Typography variant="h5" textAlign="center" gutterBottom>
//         Login to enter dashboard
//       </Typography>
//       <LoginForm submitForm={submitForm} loading={loading} />
//       <Button onClick={getGoogleLoginLink}>Login with Google</Button>
//       {error && <Error>{error}</Error>}
//     </Paper>
//   );
// };

// export default Login;
