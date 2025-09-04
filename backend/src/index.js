import express from 'express'
import config from './utils/config.js'
import connectDb from './lib/db.js'

const app = express()

const PORT = config.PORT 

app.listen(PORT, () => {
    connectDb()
    console.log(`Server running on port: ${PORT}`)
})