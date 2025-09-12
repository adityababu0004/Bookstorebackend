import express from "express";
import { 
  userLogin, 
  userRegister, 
  refreshAccessToken 
} from "../../Controller/auth/auth.controller.js";
import authUser from "../../Middleware/auth.js";

const authRouter = express.Router();

// User Registration
authRouter.post("/register", userRegister);

// User Login
authRouter.post("/login", userLogin);

// Refresh Access Token
authRouter.post("/refresh",authUser,  refreshAccessToken );

export { authRouter };
