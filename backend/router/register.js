import express from "express"
import { registerUser } from "../controller/registerController.js"

const registerRoute = express.Router()

registerRoute.post('/', registerUser)

export default registerRoute