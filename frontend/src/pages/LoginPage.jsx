import { useState } from "react"
import userService from "../services/userService"
import { Link } from "react-router-dom"

const LoginPage = ({setIsLoggedIn}) => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })

    const handleLogin = (e) => {
        e.preventDefault()
        userService
        .login(formData)
        .then(data => setIsLoggedIn(data))
        .catch(err => console.error(err))
    }

    return(
        <div id="login-section">
            <form onSubmit={handleLogin}>
                <div>
                    <label>Username:</label>
                    <input type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})}/>
                </div>
                
                <div>
                    <label>Password:</label>
                    <input type="text" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}/>
                </div>
                
                <button type="submit">Login</button>
                <div>Don't have an account?</div>
                <Link to = '/signup'>Sign Up</Link>
            </form>
        </div>
    )
}

export default LoginPage