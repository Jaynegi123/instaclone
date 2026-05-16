import express from 'express'
import dotenv from 'dotenv'
import cookieparser from 'cookie-parser'
import authRouter from './routes/authroutes.js'
import postroutes from './routes/postroute.js'
import userrouter from './routes/userroute.js'
import cors from 'cors'

dotenv.config()

const app = express()
app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}))

app.use(express.json())
app.use(cookieparser())
app.use('/api/auth', authRouter)


app.use('/api/posts', postroutes)
app.use('/api/users', userrouter)


export default app