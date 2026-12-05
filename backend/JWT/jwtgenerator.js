import jwt from "jsonwebtoken";
import dotenv from 'dotenv'

dotenv.config()

export const getJWTKey = (email, role, username, id) => {
    const toke = jwt.sign(
        {
            email: email,
            username: username,
            role: role,
            id: id
        },
        process.env.JWT_key
    )
    return toke
}