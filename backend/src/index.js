import express from 'express'
import config from './utils/config.js'
import connectDb from './lib/db.js'
import { errorHandler } from './utils/middleware.js'

const app = express()

const PORT = config.PORT
const MONGODB_URI = config.MONGODB_URI

app.use('/api/tasks', taskRouter)

app.use(errorHandler)

app.listen(PORT, () => {
    connectDb(MONGODB_URI)
    console.log(`Server running on port: ${PORT}`)
})