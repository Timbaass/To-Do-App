import mongoose from 'mongoose'

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String
    },
    passwordHash: {
        type: String
    }
})

const User = mongoose.model('User', userSchema)

export default User