import express from 'express'
import { addTask, addTask, deleteTask } from '../controller/tasks.controller.js'

const router = express.Router()

router.get('/', getTasks)

router.post('/', addTask)

router.delete('/:id', deleteTask)

export default router