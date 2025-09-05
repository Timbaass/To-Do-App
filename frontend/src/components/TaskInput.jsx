const TaskInput = ({ handleTask, task, setTask }) => {
    return (
        <div id='input-section'>
            <form onSubmit={handleTask}>
                <label>Task</label>
                <input
                type="text"
                value={task}
                onChange={({target}) => setTask(target.value)} />
                <button type='submit'>Add</button>
            </form>
        </div>
    )
}

export default TaskInput