import { addNewTask } from "../model/taskModel.js";
import { getTask } from "../model/taskModel.js";
import { getTaskItID } from "../model/taskModel.js";
import { upadteTaskDB } from "../model/taskModel.js";
import { deleteTaskDB } from "../model/taskModel.js";

export const getUserTask = async (req, res) => {
    try {
        const role = req.user.role
        const userID = req.user.id
        const result = await getTask(userID, role)
        if (result.recordset.length === 0) {
            return res.json({
                message: []
            })
        }
        else {
            res.json({
                message: result.recordset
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

export const getTaskById = async (req, res) => {
    try {
        const id = Number(req.params.id)
        const role = req.user.role
        const userID = req.user.id
        if (isNaN(id)) {
            return res.json({
                message: "invalid formt"
            })
        }
        const result = await getTaskItID(id, role, userID)
        if (result.recordset.length === 0) {
            return res.json({
                message: `there is not task with ID ${id}`
            })
        }
        else {
            res.json({
                message: result.recordset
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

export const addTask = async (req, res) => {
    try {
        const reqBody = {
            ...req.body,
            userID: req.user.id
        }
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

export const upadteTask = async (req, res) => {
    try {
        const id = Number(req.query.id)
        const reqBody = req.body
        if (!Number.isInteger(id) ||
            !Number.isInteger(Number(reqBody.id)) ||
            typeof reqBody.title !== "string" ||
            !reqBody.title.trim() ||
            typeof reqBody.description !== "string" ||
            !reqBody.description.trim() ||
            typeof reqBody.status !== "string" ||
            !reqBody.status.trim() ||
            typeof reqBody.createAt !== "string" ||
            !reqBody.createAt.trim()) {
            return res.json({ message: "invalid input" })
        }

        const result = await upadteTaskDB(reqBody, id, req.user.role, req.user.id)
        if (result.rowsAffected[0] === 0) {
            return res.json({
                message: "Task not updated"
            })
        }
        res.json({
            message: "update successfully"
        })

    }
    catch (err) {
        console.log(err)
        res.json({
            message: "Server error"
        })
    }
}

export const deleteTask = async (req, res) => {
    try {
        const id = Number(req.query.id)
        const role = req.user.role
        const userID = req.user.id

        if (isNaN(id)) {
            return res.json({
                message: 'invalid task id'
            })
        }

        const result = await deleteTaskDB(id, role, userID)

        if (result.rowsAffected[0] === 0) {
            return res.json({
                message: 'task not found'
            })
        }

        res.json({
            message: "task deleted successfully",
        })
    } catch (err) {
        console.log(err)
        res.json({
            message: 'Server issue'
        })
    }
}