import taskService from '../services/taskService'
import trashIcon from '../assets/trash.jpg'
import pencilIcon from '../assets/pencil.svg'
import changeIcon from '../assets/change.svg'
import { useState, useRef, useEffect } from 'react'

const TaskList = ({ tasks, setTasks }) => {
  const [isChangeMode, setIsChangeMode] = useState({
    id: '',
    on: false,
  })
  const [newTask, setNewTask] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isChangeMode.on && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isChangeMode])

  const removeTask = async (id) => {
    try {
      await taskService.deleteTask(id)
      setTasks(tasks.filter(task => task.id !== id))
    } catch (err) {
      console.error(err)
    }
  }

  const toggleTask = async (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
    const task = await taskService.getTask(id)
    const newTask = {...task, completed: !task.completed}
    await taskService.changeTask(id, newTask)
  }

  const changeTask = (id) => {
    const task = tasks.find(task => task.id === id)
    if (!task) return

    if(isChangeMode.on && isChangeMode.id === id){
      const changedTask = {...task, content: newTask}

      setTasks(tasks.map(t => t.id === id ? changedTask : t))
      taskService.changeTask(id, changedTask)

      setIsChangeMode({id: '', on: false})
      setNewTask('')
    } else {
      setNewTask(task.content)
      setIsChangeMode({id: id, on: true})
    }

  } 
    const handleKeyDown = (e, taskId) => {
    if (e.key === 'Enter') {
      changeTask(taskId)
    } else if (e.key === 'Escape') {
      setIsChangeMode({ id: '', on: false })
      setNewTask('')
    }
  }

  return (
    <div id="tasks-section">
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              style={{
                width: "18px",
                height: "18px",
                cursor: "pointer",
                accentColor: "green"
              }}
            />
            {isChangeMode.id === task.id && isChangeMode.on ?
            (<input
              className='task-content'
              type='text'
              placeholder='Change task'
              ref={inputRef}
              onKeyDown={e => handleKeyDown(e, task.id)}
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              />)
            : 
            (<span
              className="task-content"
              title={task.content}
              style={{
                marginLeft: "8px",
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "gray" : "black"
              }}
            >
              {task.content}
            </span>)}
          
            <button id='del-button' onClick={() => removeTask(task.id)}>
              <img src={trashIcon} alt="delete" width={12} />
            </button>
 
            <button id='change-button' onClick={() => changeTask(task.id)}>
              <img src={isChangeMode.on && isChangeMode.id === task.id ? changeIcon : pencilIcon}  alt="change" width={16}/>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList
