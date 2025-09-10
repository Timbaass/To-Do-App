import express from 'express'
import config from './utils/config.js'
import connectDb from './lib/db.js'
import { errorHandler } from './utils/middleware.js'
import taskRouter from './route/tasks.route.js'
import authRouter from './route/auth.route.js'
import cookieParser from 'cookie-parser'
import path from 'path'

const __dirname = path.resolve()

const app = express()

app.use(express.json())
app.use(cookieParser())

const PORT = config.PORT
const MONGODB_URI = config.MONGODB_URI

app.use('/api/auth', authRouter)
app.use('/api/tasks', taskRouter)

if (config.NODE_ENV === 'production'){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("/*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
}) 
} else {
    console.log("Development or Test mode: frontend not served from dist")
}

app.use(errorHandler)

app.listen(PORT, () => {
    connectDb(MONGODB_URI)
    console.log(`Server running on port: ${PORT}`)
})