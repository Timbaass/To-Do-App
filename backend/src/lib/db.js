import mongoose from 'mongoose'
import config from '../utils/config.js'

const connectDb = async () => {
    try {
        const conn = await mongoose.connect(config.MONGODB_URI)
        console.log('Connected to the database:', conn.connection.host)
    } catch (error) {
        console.log('Failed to connect to the database: ', error.message)
    }
}

export default connectDb