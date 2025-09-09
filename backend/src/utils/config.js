import dotenv from 'dotenv'

dotenv.config('../../.env')

const MONGODB_URI = process.env.MONGODB_URI
const PORT = process.env.PORT
const SECRET = process.env.SECRET
const HG_API_KEY = process.env.HG_API_KEY

export default {PORT, MONGODB_URI, SECRET, HG_API_KEY}