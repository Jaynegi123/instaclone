import express from 'express'
import Identify from '../middleware/authmiddleware.js'
import { registercontrollers, logincontroller, getmecontroller } from '../controllers/authcontroller.js';

const authRouter = express.Router()

authRouter.post('/register', registercontrollers)


authRouter.post("/login", logincontroller)

authRouter.get('/get-me', Identify, getmecontroller)

export default authRouter;