import sql from "../config/database.js"

export const getTask = async (userID, role) => {
    const request = new sql.Request()

    if (role === "admin") {
        return await request
            .query(`  select * from Tasks`)
    }
    return await request
        .input('userID', sql.Int, userID)
        .query(`
        select * from Tasks
        where userID = @userID
        `)
}

export const getTaskItID = async (id, role, userID) => {
    const request = new sql.Request()
        .input('id', sql.Int, id)

    if (role === "admin") {
        return await request
            .query(`  select * from Tasks
                 where id = @id
                `)
    }

    return await request
        .input('userID', sql.Int, userID)
        .query(`
         select * from Tasks
         where id = @id and userID = @userID
        `)
}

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

export const upadteTaskDB = async (upadteTask, id, role, userID) => {
    const request = new sql.Request()
    return await request
        .input('id', sql.Int, upadteTask.id)
        .input('title', sql.VarChar, upadteTask.title)
        .input('description', sql.VarChar, upadteTask.description)
        .input('status', sql.VarChar, upadteTask.status)
        .input('createAt', sql.VarChar, upadteTask.createAt)
        .input('oldID', sql.Int, id)
    const ownershipClause = role === "admin" ? "" : "and userID = @userID"

    if (role !== "admin") {
        request.input('userID', sql.Int, userID)
    }

    return await request.query(`
            update Tasks
            set
              id =  @id,
              title = @title,
              description= @description,
              status = @status,
              createAt = @createAt
              where id = @oldID ${ownershipClause}
`)
}

export const deleteTaskDB = async (id, role, userID) => {
    const request = new sql.Request()

    if (role === "admin") {
        return await request
            .input('id', sql.Int, id)
            .query(`delete from Tasks
                   where id = @id`)
    }
    else {
        return await request
            .input('id', sql.Int, id)
            .input('userID', sql.Int, userID)
            .query(`delete from Tasks
                   where id = @id and userID = @userID` )
    }
}