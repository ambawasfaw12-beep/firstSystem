import express from "express"
import { addTask } from "../controller/taskController.js"
import { authenticateUser } from "../middleware/jwtverifymiddlware.js"

const taskRoute = express.Router()

taskRoute.post('/', authenticateUser, addTask)

export default taskRoute