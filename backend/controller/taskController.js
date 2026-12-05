import { addNewTask } from "../model/taskModel.js";

export const addTask = async (req, res) => {
    try {
        const reqBody = req.body
        if (!reqBody.id && !reqBody.title && !reqBody.description && !reqBody.status && !reqBody.createAt && !reqBody.userID) {
            return res.json({ message: "invalid input" })
        }

        const result = await addNewTask(reqBody)
        if (result.rowsAffected[0] === 0) {
            return res.json({
                message: "task not added"
            })
        }
        res.json({
            message: "task added successfully"
        })
    }
    catch (err) {
        console.log(err)
        res.json({
            message: "Server error"
        })
    }
}