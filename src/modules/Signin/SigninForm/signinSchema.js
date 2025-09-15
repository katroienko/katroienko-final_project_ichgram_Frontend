import * as Yup from "yup";
import { passwordSchema, emailSchema } from "../../../shared/utils/validation";

const signinSchema = Yup.object({
  email: emailSchema,
  fullName: Yup.string()
    .min(2, "Full name is too short")
    .required("Full name is required"),
  username: Yup.string()
    .min(3, "Username is too short")
    .required("Username is required"),
  password: passwordSchema,
});

export default signinSchema;



// import * as Yup from "yup";

// import { passwordSchema, emailSchema } from "../../../shared/utils/validation";

// const loginSchema = Yup.object({
//     email: emailSchema,
//     password: passwordSchema,
// });

// export default loginSchema;