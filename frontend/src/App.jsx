import { useState } from 'react'
import TaskList from '../components/TaskList'
import TaskInput from '../components/TaskInput'

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  const handleTask = (e) => {
    e.preventDefault()
    task && setTasks([...tasks, task]) || tasks && setTask('')
  }

  return (
    <div id='Container'>
      <TaskInput handleTask = {handleTask} task = {task} setTask = {setTask}/>
      <TaskList tasks={tasks}/>
    </div>
  )
}

export default App