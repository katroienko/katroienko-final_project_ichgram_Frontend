import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams, Link } from "react-router-dom";

import Error from "../../shared/components/Error/Error";
import SigninForm from "./SigninForm/SigninForm";
import Ichgram from "../../shared/components/ichgram/ichgram";
import Button from "../../shared/components/Button/Button";

import { selectAuth } from "../../redux/auth/auth-selectors";
import { login, loginWithGoogle } from "../../redux/auth/auth-thunks";
import { verifyUserApi, getGoogleLoginLinkApi } from "../../shared/api/auth-api";


import styles from "./Signin.module.css";

const Signin = () => {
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
    <div>
      <div className={styles.box}>
        {successVerify && (
          <div
            className={`${styles.msg} ${styles.success}`}
            role="status"
            aria-live="polite"
          >
            Email successfully verified
          </div>
        )}
        
        <Ichgram width={190} height={106}/>
        <h2 className={styles.heading}>Sign up to see photos and videos
        from your friends.</h2>
        <SigninForm submitForm={submitForm} loading={loading} />
        <Button onClick={getGoogleLoginLink} disabled={loading}  className={styles.btn}>
           Sign in / Login  in with Google
        </Button>
        {/* <button
          type="button"
          onClick={getGoogleLoginLink}
          className={styles.btn}
          disabled={loading}
        >
          Login / Sign in with Google
        </button> */}
        {/* тут не вірна логіка треба щоб був роут на реєстрацію з логіном */}
        <Button onClick={getGoogleLoginLink} disabled={loading}  className={styles.btn} >
          Sign in with email
        </Button >
        {/* <button
          type="button"
          onClick={getGoogleLoginLink}
          className={styles.btn}
          disabled={loading}
        >
          Sign in with email
        </button> */}
        {error && <Error>{error}</Error>}
        </div>
      <div/>
        <div className={styles.haveaccount}>
          Have an account? <Link to="/login" className={styles.haveaccountLink}>Log in</Link>
        </div>
    </div>
  );
};

export default Signin;



// import { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { useSearchParams } from "react-router-dom";

// import Error from "../../shared/components/Error/Error";
// import SigninForm from "./SigninForm/SigninForm";

// import { selectAuth } from "../../redux/auth/auth-selectors";
// import { login, loginWithGoogle } from "../../redux/auth/auth-thunks";
// import { verifyUserApi, getGoogleLoginLinkApi } from "../../shared/api/auth-api";

// import { Link } from "react-router-dom";


// const box = {
//   width: "350px",
//   padding: "42px",
//   borderRadius: "10px",
//   border: "1px solid #e5e7eb",
//   background: "#fff",
//  };

// const msg = {
//   margin: "0 0 10px 0",
//   padding: "8px 10px",
//   borderRadius: "8px",
//   fontSize: "14px",
// };

// const Signin = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [successVerify, setSuccessVerify] = useState(false);
//   const { loading, error } = useSelector(selectAuth);
//   const dispatch = useDispatch();

//   const verificationCode = searchParams.get("verificationCode");
//   const code = searchParams.get("code");

//   const getGoogleLoginLink = async () => {
//     try {
//       const { link } = await getGoogleLoginLinkApi();
//       window.location.href = link; // редирект на Google OAuth
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // верифікація email по verificationCode з query
//   useEffect(() => {
//     if (!verificationCode) return;

//     (async () => {
//       try {
//         await verifyUserApi(verificationCode);
//         setSuccessVerify(true);
//         setSearchParams({}); // очистити query-параметри
//       } catch (err) {
//         console.error(err);
//       }
//     })();
//   }, [verificationCode, setSearchParams]);

//   // логін через Google по коду з query
//   useEffect(() => {
//     if (!code) return;

//     dispatch(loginWithGoogle(code));
//     setSearchParams({});
//   }, [code, dispatch, setSearchParams]);

//   const submitForm = (payload) => dispatch(login(payload));

//   return (
//     <div style={box}>
//       {successVerify && (
//         <div
//           style={{
//             ...msg,
//             background: "#ecfdf5",
//             border: "1px solid #10b981",
//             color: "#065f46",
//           }}
//           role="status"
//           aria-live="polite"
//         >
//           Email successfully verified
//         </div>
//       )}
//       <div>
      
//       <h2 style={{ textAlign: "center", margin: "0 0 12px 0" }}>
//         Login to enter dashboard
//       </h2>

//       <SigninForm submitForm={submitForm} loading={loading} />

//       <button
//         type="button"
//         onClick={getGoogleLoginLink}
//         style={{
//           width: "100%",
//           marginTop: "8px",
//           padding: "10px",
//           borderRadius: "8px",
//           border: "1px solid #d1d5db",
//           background: "#f9fafb",
//           cursor: "pointer",
//         }}
//         disabled={loading}
//       >
//         Login / Sign in with Google
//       </button>
//       <button
//         type="button"
//         onClick={getGoogleLoginLink}
//         style={{
//           width: "100%",
//           marginTop: "8px",
//           padding: "10px",
//           borderRadius: "8px",
//           border: "1px solid #d1d5db",
//           background: "#f9fafb",
//           cursor: "pointer",
//         }}
//         disabled={loading}
//       >
//         Sign in with email
//       </button>


//       {error && <Error>{error}</Error>}
//       </div>
//       <div>
//           Have an account? <Link to="/login">Log in</Link>
//         </div>
       
//     </div>
//   );
// };

// export default Signin;




