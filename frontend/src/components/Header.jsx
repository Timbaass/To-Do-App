import userService from "../services/userService"

const Header = ({setIsLoggedIn}) => {
    const handleLogout = () => {
        userService
        .logout()
        .then(() => setIsLoggedIn(false))
        .catch(err => console.error(err))
    }
    return(
        <header>
        <button onClick={handleLogout}>
            Logout
        </button>
        </header>

    )
}

export default Header