import taskService from '../services/taskService'
import trashIcon from '../assets/trash.jpg'

const TaskList = ({ tasks, setTasks }) => {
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

            <span
              className="task-content"
              title={task.content}
              style={{
                marginLeft: "8px",
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "gray" : "black"
              }}
            >
              {task.content}
            </span>

            <button onClick={() => removeTask(task.id)}>
              <img src={trashIcon} alt="delete" width={12} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList
