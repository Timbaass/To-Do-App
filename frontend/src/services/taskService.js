import axios from 'axios'
const baseUrl = '/api/tasks'

const getTask = async (id) => {
    const response = await axios.get(baseUrl + `/${id}`)
    return response.data
}

const getTasks = async () => {
    const response = await axios.get(baseUrl)
    return response.data
}

const addTask = async (credentials) => {
    const response = await axios.post(baseUrl, credentials)
    return response.data
}

const deleteTask = async (id) => {
    const response = await axios.delete(baseUrl + `/${id}`)
    return response.status
}

const changeTask = async (id, credentials) => {
    const response = await axios.put(baseUrl + `/${id}`, credentials)
    return response.data
}

const suggestTask = async (credentials) => {
    const response = await axios.post(baseUrl + '/ai', credentials)
    return response.data
}

export default { getTasks, addTask, deleteTask, changeTask, getTask, suggestTask }