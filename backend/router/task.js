import express from "express"
import { addTask } from "../controller/taskController.js"
import { authenticateUser } from "../middleware/jwtverifymiddlware.js"
import { getUserTask } from "../controller/taskController.js"
import { getTaskById } from "../controller/taskController.js"
import { upadteTask } from "../controller/taskController.js"
import { deleteTask } from "../controller/taskController.js"

const taskRoute = express.Router()

taskRoute.post('/', authenticateUser, addTask)
taskRoute.get('/', authenticateUser, getUserTask)
taskRoute.get('/:id', authenticateUser, getTaskById)
taskRoute.put('/', authenticateUser, upadteTask)
taskRoute.delete('/', authenticateUser, deleteTask)

export default taskRoute