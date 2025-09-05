import jwt from 'jsonwebtoken'
import config from './config.js'

const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, config.SECRET, {expiresIn: '7d'})

  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 1000 * 24 * 7
  })

  return token
}

export default generateToken