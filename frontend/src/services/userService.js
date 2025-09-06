import axios from 'axios'
const baseUrl = '/api/auth'

const checkAuth = async () => {
    const response = await axios.get(baseUrl + '/check')
    return response.data
}

const login = async (credintials) => {
    const response = await axios.post(baseUrl + '/login', credintials)
    return response.data
}

const signUp = async (credintials) => {
    const response = await axios.post(baseUrl + '/signup', credintials)
    return response.data
}

const logout = async () => {
    const response = await axios.post(baseUrl + '/logout')
    return response.data
}

export default {checkAuth, login, signUp, logout}