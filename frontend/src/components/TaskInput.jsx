import taskService from "../services/taskService"
import { useState } from "react"
import Spinner from "./Spinner"

const TaskInput = ({ handleTask, task, setTask, tasks, setTasks }) => {
    const [isGenerating, setIsGenerating] = useState(false)
    const getSuggestion = async () => {
        try {
            setIsGenerating(true)
            const response = await taskService.suggestTask({ tasks });
            
            const savedTask = await taskService.addTask(response);

            setTasks([...tasks, savedTask]);
        } catch (error) {
            console.error(error);
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <>
        <div id="suggest-task" style={{ margin: "20px 0", textAlign: "center", display: "flex", justifyContent: "center",alignItems: "center" }}>
            <span style={{ marginRight: "12px" }}>Don't know what to do?</span>
            <button style={{
                padding: "8px 16px",
                borderRadius: "12px",
                border: "none",
                background: "#242424",
                color: "#fff",
                cursor: isGenerating ? "not-allowed" : "pointer",
                minWidth: "120px",
                height: "40px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
            onClick={getSuggestion}
            disabled={isGenerating}
            >
            {isGenerating ? <><div className="spinner"></div></>: 'Get Suggestion'}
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