import express from 'express'
import config from './utils/config.js'
import connectDb from './lib/db.js'
import { errorHandler } from './utils/middleware.js'
import taskRouter from './route/tasks.route.js'
import authRouter from './route/auth.route.js'
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json())
app.use(cookieParser())

const PORT = config.PORT
const MONGODB_URI = config.MONGODB_URI

app.use('/api/auth', authRouter)
app.use('/api/tasks', taskRouter)

app.use(errorHandler)

app.listen(PORT, () => {
    connectDb(MONGODB_URI)
    console.log(`Server running on port: ${PORT}`)
})