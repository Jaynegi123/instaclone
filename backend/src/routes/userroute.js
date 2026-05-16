import express from "express";
import followcontroller, { unfollowuser } from "../controllers/usercontroller.js";
import identifyUser from '../middleware/authmiddleware.js'

const userRouter = express.Router();

userRouter.post("/follow/:username", identifyUser, followcontroller);
userRouter.post("/unfollow/:username", identifyUser, unfollowuser);

export default userRouter;