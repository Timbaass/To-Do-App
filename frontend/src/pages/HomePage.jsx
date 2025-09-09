import TaskList from '../components/TaskList'
import TaskInput from '../components/TaskInput'
import { useState, useEffect } from 'react'
import Header from '../components/Header'
import taskService from '../services/taskService'

const HomePage = ({setIsLoggedIn}) => {
    const [task, setTask] = useState("")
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

    const handleTask = async (e) => {
        e.preventDefault()
        if(!task.trim()) return

        try {
            const newTask = await taskService.addTask({content: task})
            setTasks([...tasks, newTask])
            setTask('')
        } catch (error) {
            console.error(err)
        }
    }

    return (
        <div id='Container'>
            <Header setIsLoggedIn={setIsLoggedIn}/>
            <TaskInput handleTask = {handleTask} task = {task} setTask = {setTask} tasks={tasks} setTasks={setTasks}/>
            <TaskList tasks={tasks} setTasks = {setTasks}/>
        </div>
    )
}

export default HomePage