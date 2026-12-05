import sql from "../config/database.js"

export const addNewTask = async (task) => {
    const request = new sql.Request()
    return await request
        .input('id', sql.Int, task.id)
        .input('title', sql.VarChar, task.title)
        .input('description', sql.VarChar, task.description)
        .input('status', sql.VarChar, task.status)
        .input('createAt', sql.VarChar, task.createAt)
        .input('userID', sql.Int, task.userID)
        .query(`
            insert into Tasks
            values(
                @id,
                @title,
                @description,
                @status,
                @createAt,
                @userID
)`)
}