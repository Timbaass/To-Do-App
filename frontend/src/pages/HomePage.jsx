import TaskList from '../components/TaskList'
import TaskInput from '../components/TaskInput'
import { useState, useEffect } from 'react'
import Header from '../components/Header'
import taskService from '../services/taskService'

const HomePage = ({setIsLoggedIn}) => {
    const [tasks, setTasks] = useState([])

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const data = await taskService.getTasks()
                setTasks(data)
            } catch (error) {
                console.error(err)
            }
        }
        fetchTasks()
    }, [])

    return (
        <div id='Container'>
            <Header setIsLoggedIn={setIsLoggedIn}/>
            <TaskInput tasks={tasks} setTasks={setTasks}/>
            <TaskList tasks={tasks} setTasks = {setTasks}/>
        </div>
    )
}

export default HomePage