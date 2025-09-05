import jwt from 'jsonwebtoken'
import config from '../utils/config.js'

export const authRoute = (req, res, next) => {
    const token = req.cookies.token

    if (!token) return res.status(401).send({error: "Token not found"})

    try {
        const decoded = jwt.verify(token, config.SECRET)
        req.userId = decoded.userId
        next()
    } catch (error) {
        return res.status(401).json({ error: 'Invalid or expired token' })
    }
}