import taskService from '../services/taskService'

const TaskList = ({ tasks, setTasks}) => {
    const removeTask = async (id) => {
        try {
            await taskService.deleteTask(id)
            setTasks(tasks.filter(task => task.id !== id))
        } catch (err) {
            console.error(err)
        }
    }
    return (
        <div id='tasks-section'>
            <ul>
                {tasks.map(task => (
                    <li key={task.id}>
                    <span className="task-content" title={task.content}>{task.content}</span>
                    <button onClick={() => removeTask(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TaskList