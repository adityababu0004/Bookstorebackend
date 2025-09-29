import express from "express";
import { 
  userLogin, 
  userRegister, 
  refreshAccessToken, 
  verifyOtp
} from "../../Controller/auth/auth.controller.js";
 import authUser from "../../Middleware/auth.js";
import validateUser from '../../Middleware/Validators/userValidator.js'

const authRouter = express.Router();

// User Registration
authRouter.post("/register", validateUser, userRegister);

// Otp verfication
authRouter.post("/verify-otp",verifyOtp)

// User Login
 authRouter.post("/login", userLogin);

// Refresh Access Token
 authRouter.post("/refresh",refreshAccessToken );

export { authRouter };
