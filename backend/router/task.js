import express from "express"
import { addTask } from "../controller/taskController.js"
import { authenticateUser } from "../middleware/jwtverifymiddlware.js"
import { getUserTask } from "../controller/taskController.js"
import { getTaskById } from "../controller/taskController.js"

const taskRoute = express.Router()

taskRoute.post('/', authenticateUser, addTask)
taskRoute.get('/', getUserTask)
taskRoute.get('/:id', getTaskById)
taskRoute.put('/', authenticateUser,)
taskRoute.delete('/', authenticateUser,)

export default taskRoute