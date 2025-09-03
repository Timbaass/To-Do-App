import express from 'express'
import config from './utils/config.js'

const app = express()

const PORT = config.PORT 

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
})