import dotenv from 'dotenv'

dotenv.config('../../.env')

const MONGODB_URI = process.env.MONGODB_URI
const PORT = process.env.PORT

export default {PORT, MONGODB_URI}