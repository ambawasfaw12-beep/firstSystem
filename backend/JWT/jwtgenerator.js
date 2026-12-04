import jwt from "jsonwebtoken";
import dotenv from 'dotenv'

dotenv.config()

export const getJWTKey = (email, role, username) => {
    const toke = jwt.sign(
        {
            email: email,
            username: username,
            role: role
        },
        process.env.JWT_key
    )
    return toke
}