import express from "express"
import dotenv from 'dotenv'
import cors from 'cors'
import logger from './middleware/logger.js'
import { createConnectionWithDataBase } from "./config/database.js"
import registerRoute from "./router/register.js"
import loginRouter from "./router/login.js"
import taskRoute from "./router/task.js"

const app = express()

dotenv.config()
const PORT = process.env.PORT 
createConnectionWithDataBase()

app.use(cors())
app.use(express.json())
app.use(logger)
app.use('/register', registerRoute)
app.use('/login', loginRouter)
app.use('/task', taskRoute)

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT ${PORT}`)
})