import express from 'express'
import { getTasks, addTask, deleteTask, updateTask, getTask } from '../controller/tasks.controller.js'
import { authRoute } from '../lib/authRoute.js'

const router = express.Router()

router.get('/', authRoute, getTasks)
router.get('/:id', authRoute, getTask)

router.post('/', authRoute, addTask)

router.put('/:id', authRoute, updateTask)

router.delete('/:id', authRoute, deleteTask)

export default router