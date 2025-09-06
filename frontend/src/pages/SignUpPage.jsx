import { useState } from "react"
import userService from "../services/userService"
import { Link } from "react-router-dom"

const SignUpPage = ({setIsLoggedIn}) => {
    const [formData, setFormData] = useState({username: '', name : '', password : ''})

    const handleSignUp = (e) => {
        e.preventDefault()
        if(!formData.username || !formData.name || !formData.password) return console.error('Fields can not be empty.')
        userService
        .signUp(formData)
        .then(data => setIsLoggedIn(data))
        .catch(err => console.error(err))
    }

    return(
        <div id="signup-section">
            <form onSubmit={handleSignUp}>
                <div>
                    <label>Username:</label>
                    <input type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})}/>
                </div>
                <div>
                    <label>Name:</label>
                    <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}/>
                </div>
                <div>
                    <label>Password:</label>
                    <input type="text" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}/>
                </div>
                <button type="submit">SignUp</button>
                <div>Already have an account?</div>
                <Link to = '/login'>Login</Link>
            </form>
        </div>
    )
}

export default SignUpPage