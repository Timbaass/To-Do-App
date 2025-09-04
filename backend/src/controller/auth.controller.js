import User from '../models/user.model.js'
import bcrypt from 'bcrypt'

export const signup = async (req, res, next) => {
    const {username, name, password} = req.body

    if (!username || !password) {
        return res.status(400).send({error: 'Username and password needs to be filled.'})
    }

    if (password.length < 6) return res.status(400).send({error: 'Password must be at least 6 length long.'})
    
    const user = await User.findOne({username})

    if (user) return res.status(400).send({error: 'That username already created.'})

    const salt = await bcrypt.genSalt(10)
    const passwordHash = await bcrypt.hash(password, salt)

    const newUser = new User({username, name, passwordHash})

    try {
        const savedUser = await newUser.save()

        if (!savedUser) return res.status(400).send({error: "User can not be saved."})
        
        res.status(201).json(savedUser)
    } catch (error) {
        next(error)
    }
}

export const login = async (req, res, next) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).send({ error: "Username and password must be filled." });
    }

    try {
        const user = await User.findOne({ username });

        if (!user) return res.status(400).send({ error: "Password or username is not correct" })

        const correctPassword = await bcrypt.compare(password, user.passwordHash);

        if (!correctPassword) return res.status(400).send({ error: "Password or username is not correct" })

        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};


export const logout = async (req, res, next) => {

}