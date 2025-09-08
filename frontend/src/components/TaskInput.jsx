const TaskInput = ({ handleTask, task, setTask }) => {
    return (
        <>
        <div id="suggest-task" style={{ margin: "20px 0", textAlign: "center" }}>
            <span style={{ marginRight: "12px" }}>Don't know what to do?</span>
            <button style={{
                padding: "8px 16px",
                borderRadius: "12px",
                border: "none",
                background: "#242424",
                color: "#fff",
                cursor: "pointer"
            }}>
            Get Suggestion
            </button>
        </div>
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
        </>
    )
}

export default TaskInput