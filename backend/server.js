import express from "express"
import dotenv from 'dotenv'
import logger from './middleware/logger.js'
import { createConnectionWithDataBase } from "./config/database.js"
import registerRoute from "./router/register.js"

const app = express()

dotenv.config()
const PORT = process.env.PORT 
createConnectionWithDataBase()

app.use(express.json())
app.use(logger)
app.use('/register', registerRoute)

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT ${PORT}`)
})