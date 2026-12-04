import sql from "../config/database.js";

export const getAllUsers = async (email, password) => {
    const request = new sql.Request()
    return await request
        .input('email', sql.VarChar, email)
        .input('password', sql.VarChar, password)
        .query(`
            select * from Users
            where email = @email and password = @password
            `)
}

export const addNewUserToDataBase = async (newUser) => {
    const request = new sql.Request()

    return await request
        .input('id', sql.Int, newUser.id)
        .input('username', sql.VarChar, newUser.username)
        .input('email', sql.VarChar, newUser.email)
        .input('password', sql.VarChar, newUser.password)
        .input('role', sql.VarChar, newUser.role)
        .query(`insert into Users
                values (
                @id,
                @username,
                @email,
                @password,
                @role
                )
                `)
}