const TaskList = ({ tasks }) => {
    return (
        <div id='tasks-section'>
            <ul>
            {tasks.map((content, index) => <li key={index}>{content}</li>)}
            </ul>
        </div>
    )
}

export default TaskList