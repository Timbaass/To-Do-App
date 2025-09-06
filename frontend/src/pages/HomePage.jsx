import TaskList from '../components/TaskList'
import TaskInput from '../components/TaskInput'
import { useState } from 'react'
import Header from '../components/Header'

const HomePage = ({setIsLoggedIn}) => {
    const [task, setTask] = useState("")
    const [tasks, setTasks] = useState([])

    const handleTask = (e) => {
        e.preventDefault()
        task && setTasks([...tasks, task]) || tasks && setTask('')
    }

    return (
        <div id='Container'>
            <Header setIsLoggedIn={setIsLoggedIn}/>
            <TaskInput handleTask = {handleTask} task = {task} setTask = {setTask}/>
            <TaskList tasks={tasks}/>
        </div>
    )
}

export default HomePage