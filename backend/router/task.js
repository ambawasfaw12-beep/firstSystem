import express from "express"
import { authenticateUser } from "../middleware/jwtverifymiddlware.js"

const taskRoute = express.Router()

taskRoute.post('/', authenticateUser)