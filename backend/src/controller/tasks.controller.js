import Task from '../models/task.model.js'

export const getTask = async (req, res, next) => {
    const id = req.params.id
    try {
        const task = await Task.findById(id)
        if (!task) return res.status(404).send({error: "Could not found"})
        res.status(200).json(task)
    } catch (error) {
        next(error)
    }
}

export const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({ userId: req.userId })
        res.status(200).json(tasks)
    } catch (error) {
        next(error)
    }
}

export const addTask = async (req, res, next) => {
    let {content, completed} = req.body
    const userId = req.userId

    if(!content) return res.status(400).send({error: "content must be filled."})
    if(completed == null) completed = false

    const newTask = new Task({content, completed, userId})
    try {
        const task = await newTask.save()
        res.status(201).json(task)
    } catch (error) {
        next(error)
    }
}

export const deleteTask = async (req, res, next) => {
    const id = req.params.id

    try {
        const task = await Task.findByIdAndDelete(id)

        if(!task) return res.status(404).send({error: "Task can not found."})
    
        res.status(204).end()
    } catch (error) {
        next(error)
    }
}

export const updateTask = async (req, res, next) => {
    const id = req.params.id
    const {content, completed} = req.body || {}

    try {
        const task = await Task.findById(id)
        if (!task) return res.status(404).send({error: "Could not found task."})

        const newTask = {
            content: content ? content : task.content,
            completed: completed !== null ? completed : task.completed
        }
        
        const savedTask = await Task.findByIdAndUpdate(id, newTask, {new: true, runValidators: true})

        if(!savedTask) return res.status(404).send({error: "Could not found"})

        res.status(200).json(savedTask)
    } catch (error) {
        next(error)
    }
}