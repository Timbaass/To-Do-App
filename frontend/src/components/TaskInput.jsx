const TaskInput = ({ handleTask, task, setTask }) => {
    return (
        <div id='task-input'>
            <form onSubmit={handleTask}>
                <input
                placeholder="Add your task"
                type="text"
                value={task}
                onChange={({target}) => setTask(target.value)} />
                <button type='submit'>Add</button>
            </form>
        </div>
    )
}

export default TaskInput