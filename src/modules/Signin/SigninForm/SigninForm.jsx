import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";

import Button from "../../../shared/components/Button/Button";

import signinSchema from "./signinSchema";
import styles from "./SigninForm.module.css";

const SigninForm = ({ loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signinSchema),
  });

  // State for success/error messages
  const [message, setMessage] = useState(null);

  const onSubmit = async (values) => {
    try {
      const res = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
       
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (!res.ok) {
        // Show error message from backend
        setMessage(data.message || "Registration failed");
        return;
      }

      // Show success message from backend
      setMessage(data.message || "User registered successfully");

      reset(); // clear form after success
    } catch (error) {
      console.error("Error during registration:", error);
      setMessage("Unexpected error, please try again.");
    }
  };

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Email */}
        <label className={styles.label}>
          <input
            placeholder="Email"
            className={styles.input}
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </label>
        {errors.email && <div className={styles.error}>{errors.email.message}</div>}

        {/* Full Name */}
        <label className={styles.label}>
          <input
            placeholder="Full Name"
            className={styles.input}
            type="text"
            autoComplete="name"
            {...register("fullName")}
          />
        </label>
        {errors.fullName && <div className={styles.error}>{errors.fullName.message}</div>}

        {/* Username */}
        <label className={styles.label}>
          <input
            placeholder="User name"
            className={styles.input}
            type="text"
            autoComplete="username"
            {...register("username")}
          />
        </label>
        {errors.username && <div className={styles.error}>{errors.username.message}</div>}

        {/* Password */}
        <label className={styles.label}>
          <input
            placeholder="Password"
            className={styles.input}
            type="password"
            autoComplete="new-password"
            {...register("password")}
          />
        </label>
        {errors.password && <div className={styles.error}>{errors.password.message}</div>}

        {/* Submit button */}
        <Button
          type="submit"
          className={styles.button}
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? "Signing up…" : "Sign in with email"}
        </Button>
      </form>

      {/* Message from backend */}
      {message && <div className={styles.serverMessage}>{message}</div>}
          </div>
  );
};

export default SigninForm;





// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";

// import signinSchema from "./signinSchema";
// import styles from "./SigninForm.module.css";



// const SigninForm = ({ submitForm, loading = false }) => {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(signinSchema),
//   });

//   // const onSubmit = (values) => {
//   //   submitForm(values);
//   //   reset();
//   // };

//    const onSubmit = async (values) => {
//     try {
//       // Send request to backend API (Express)
//       const res = await fetch("http://localhost:3000/api/auth/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(values), // send form values as JSON
//       });

//       if (!res.ok) {
//         throw new Error("Registration request failed");
//       }

//       const data = await res.json();
//       console.log("User registered successfully:", data);

//       reset(); // clear form after success
//     } catch (error) {
//       console.error("Error during registration:", error);
//     }
//   };

//   return (
//     <div className={styles.wrapper}>
//       <form onSubmit={handleSubmit(onSubmit)} noValidate>
//         {/* Email */}
//         <label className={styles.label}>
//           <input placeholder="Email"
//             className={styles.input}
//             type="email"
//             autoComplete="email"
//             aria-invalid={!!errors.email}
//             aria-describedby={errors.email ? "email-error" : undefined}
//             {...register("email")}
//           />
//         </label>
//         {errors.email && (
//           <div id="email-error" className={styles.error}>
//             {errors.email.message}
//           </div>
//         )}
//         <label htmlFor="" className={styles.label}>
//           <input placeholder="Full Name"
//             className={styles.input}
//             type="name"
//             autoComplete="current-password"
//             aria-invalid={!!errors.password}
//             aria-describedby={errors.password ? "password-error" : undefined}
//             {...register("password")}
//           />
//         </label>
//         <label htmlFor="" className={styles.label}>
//           <input placeholder="User name"
//             className={styles.input}
//             type="username"
//             autoComplete="current-password"
//             aria-invalid={!!errors.password}
//             aria-describedby={errors.password ? "password-error" : undefined}
//             {...register("password")}
//           />
//         </label>
//         {/* Password */}
//         <label className={styles.label}>
//           <input placeholder="Password"
//             className={styles.input}
//             type="password"
//             autoComplete="current-password"
//             aria-invalid={!!errors.password}
//             aria-describedby={errors.password ? "password-error" : undefined}
//             {...register("password")}
//           />
//         </label>
//         {errors.password && (
//           <div id="password-error" className={styles.error}>
//             {errors.password.message}
//           </div>
//         )}
//         <div className={styles.info}>
//           <div className={styles.info1}>People who use our service may have uploaded your contact information to Instagram.Learn More </div>
//           <div>By signing up, you agree to our Terms, Privacy, Policy and Cookies Policy. </div>
//         </div>

//         <button
//           type="submit"
//           className={styles.button}
//           disabled={loading}
//           aria-busy={loading}
//         >
//           {loading ? "Signing in…" : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default SigninForm;


// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";

// import TextField from "@mui/material/TextField";
// import Button from "@mui/material/Button";

// import loginSchema from "./loginSchema";

// import styles from './LoginForm.module.css'

// const LoginForm = ({ submitForm, loading }) => {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(loginSchema),
//   });

//   const onSubmit = (values) => {
//     submitForm(values);
//     reset();
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)}>
//       <TextField
//         error={errors.email}
//         helperText={errors.email?.message}
//         {...register("email")}
//         label="email"
//         variant="filled"
//         fullWidth
//         sx={{ marginBottom: "15px" }}
//       />
//       <TextField
//         error={errors.password}
//         helperText={errors.password?.message}
//         {...register("password")}
//         label="password"
//         type="password"
//         variant="filled"
//         fullWidth
//         sx={{ marginBottom: "15px" }}
//       />
//       <Button
//         loading={loading}
//         type="submit"
//         fullWidth
//         variant="contained"
//         loadingPosition="start"
//       >
//         Login
//       </Button>
//     </form>
//   );
// };

// export default LoginForm;
