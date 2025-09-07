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
        <div className="login-signup-page">
            <form onSubmit={handleSignUp}>
                <div>
                    <input type="text" placeholder="Username" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})}/>
                </div>
                <div>
                    <input type="text" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}/>
                </div>
                <div>
                    <input type="password" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}/>
                </div>
                <button type="submit">SignUp</button>
                <Link to = '/login'>Already have an account?</Link>
            </form>
        </div>
    )
}

export default SignUpPage