import taskService from "../services/taskService"
import { useState } from "react"

const TaskInput = ({ tasks, setTasks }) => {
    const [isGenerating, setIsGenerating] = useState(false)
    const [task, setTask] = useState("")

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
    
    const handleTask = async (e) => {
        e.preventDefault()
        if(!task.trim()) return

        try {
            const newTask = await taskService.addTask({content: task})
            setTasks([...tasks, newTask])
            setTask('')
        } catch (error) {
            console.error(err)
        }
    }

    return (
        <>
        <div id="suggest-task">
            <span>Don't know what to do?</span>
            <button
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