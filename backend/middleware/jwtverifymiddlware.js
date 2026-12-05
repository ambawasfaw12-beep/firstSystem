import jwt, { decode } from "jsonwebtoken";
import dotenv from "dotenv"

dotenv.config()

// make this middleware so that to make alway run in the postion it implemted

export const authenticateUser = (req, res, next) => {

    //extract the token from the header not teh body b/c some http method don't have req.body but all http method have req.header useing brace operator

    const authHeader = req.headers['authorization']
    //this will split the incoimg data and make array and fin the value at index 1
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
        return res.json({
            message: "token not provide"
        })
    }

    jwt.verify(token, process.env.JWT_key, (err, decoded) => {
        if (err) {
            return res.json({
                message: "Invalid or expired token"
            })
        }
        req.user = decoded
        next()

    })
}