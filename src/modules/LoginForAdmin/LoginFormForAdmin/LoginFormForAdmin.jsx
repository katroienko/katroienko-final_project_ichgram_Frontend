import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Button from "../../../shared/components/Button/Button";

import loginSchema from "./loginSchema";
import styles from "./LoginForm.module.css";

const LoginForm = ({ submitForm, loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (values) => {
    submitForm(values);
    reset();
  };

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className={styles.label}>
          <input
            className={styles.input}
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            placeholder="Email"
          />
        </label>
        {errors.email && (
          <div id="email-error" className={styles.error}>
            {errors.email.message}
          </div>
        )}

        {/* Password */}
        <label className={styles.label}>
          <input
            className={styles.input}
            type="password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
            placeholder="Password"
          />
        </label>
        {errors.password && (
          <div id="password-error" className={styles.error}>
            {errors.password.message}
          </div>
        )}

        <Button
          type="submit"
          className={styles.button}
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? "Signing in…" : "Log in"}
        </Button>
        <div className={styles.divider}>
          <span>OR</span>
        </div>
        <p className={styles.message2}>Forgot password?</p>

      </form>
    </div>
  );
};

export default LoginForm;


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
