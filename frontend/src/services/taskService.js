import axios from 'axios'
const baseUrl = '/api/tasks'

const getTasks = async () => {
    const response = await axios.get(baseUrl)
    return response.data
}

const addTask = async (credentials) => {
    const response = await axios.post(baseUrl, credentials)
    return response.data
}

export default { getTasks, addTask }