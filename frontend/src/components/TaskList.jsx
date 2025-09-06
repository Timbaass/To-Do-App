const TaskList = ({ tasks }) => {
    return (
        <div id='tasks-section'>
            <ul>
            {tasks.map((task, index) => <li key={index}>{task.content}</li>)}
            </ul>
        </div>
    )
}

export default TaskList