import mongoose from 'mongoose'

const connectDb = async (MONGODB_URI) => {
    try {
        const conn = await mongoose.connect(MONGODB_URI)
        console.log('Connected to the database:', conn.connection.host)
    } catch (error) {
        console.log('Failed to connect to the database: ', error.message)
    }
}

export default connectDb