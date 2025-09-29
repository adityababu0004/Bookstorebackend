import express from 'express'
import { authRouter } from '../Routers/auth/auth.router.js'
// import userRouter from "./user/user.router.js"
 import frontendrouter from './frontend/frontend.router.js'
import { aboutRouter } from '../Routers/aboutUs/aboutUs.js'
const router =express.Router()

 router.use('/auth',authRouter);

 router.use('/frontend', frontendrouter)
 router.use('/about', aboutRouter);
 // router.use('/user',userRouter);

export default router;