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
        <div className="login-signup-page">
            <form onSubmit={handleLogin}>
                <div>
                    <input type="text" placeholder="Username" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})}/>
                </div>
                
                <div>
                    <input type="password" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}/>
                </div>
                
                <button type="submit">Login</button>
                <Link to = '/signup'>Don't have an account?</Link>
            </form>
        </div>
    )
}

export default LoginPage