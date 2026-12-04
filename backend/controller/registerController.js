import { addNewUserToDataBase } from "../model/registerModel.js"
import { getAllUsers } from "../model/registerModel.js"

export const registerUser = async (req, res) => {
    try {
        const reqBody = req.body
        if(isNaN(reqBody.id)){
            res.json({
                message: 'Invalid Id fromt'
            })
        }
        if (!reqBody.id && !reqBody.username && !reqBody.email && !reqBody.password && !reqBody.role) {
            res.json({
                message: `Incomplete input provide all need input's`
            })
        }

        const checkUSerAlreadyExist = await getAllUsers(reqBody.email, reqBody.password)

        if (checkUSerAlreadyExist.recordset.length === 0) {

            const result = await addNewUserToDataBase(reqBody)
            if (result.rowsAffected[0] === 1) {
                res.json({
                    message: 'User Registerd'
                })
            }
            else {
                res.json({
                    message: 'User not Registered'
                })
            }
        }

        else {
            res.json({
                 message: "login Email already exists"
            })
        }
    }
    catch (err) {
        console.log(err)
        res.json({
            message: 'Server error'
        })
    }
}