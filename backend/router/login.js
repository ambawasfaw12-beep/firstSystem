import express from "express";
import { loginControll } from "../controller/loginController.js";

const loginRouter = express.Router()

loginRouter.post('/', loginControll)

export default loginRouter