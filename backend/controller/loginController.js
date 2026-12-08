import { logUserIn } from "../model/loginModel.js"
import { getJWTKey } from "../JWT/jwtgenerator.js"

export const loginControll = async (req, res) => {
    try {
        const reqBody = req.body

        if (!reqBody.email && reqBody.password) {
            res.json({
                message: "Invalid input"
            })
        }

        const result = await logUserIn(reqBody.email, reqBody.password)
        const user = result.recordset
        if (user.length === 0) {
            return res.json({
                message: "singin first"
            })
        }
        else {
            const JWTtoken = getJWTKey(user[0].email, user[0].username, user[0].role, user[0].id)
            res.json({
                token: JWTtoken,
                message: "loged In"
            })
        }

    }
    catch (err) {
        console.log(err)
        res.json({
            message: "Server error"
        })
    }
}