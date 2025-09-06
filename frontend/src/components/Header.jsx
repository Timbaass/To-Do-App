import userService from "../services/userService"

const Header = ({setIsLoggedIn}) => {
    const handleLogout = () => {
        userService
        .logout()
        .then(() => setIsLoggedIn(false))
        .catch(err => console.error(err))
    }
    return(
        <header style={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "1rem",
        backgroundColor: "#f5f5f5",
        borderBottom: "1px solid #ddd"
        }}>
        <button style={{
            padding: "0.5rem 1rem",
            backgroundColor: "#e63946",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
        }} onClick={handleLogout}>
            Logout
        </button>
        </header>

    )
}

export default Header