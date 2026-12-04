import sql from "../config/database.js"

export const logUserIn = async (email, password) => {
    const request = new sql.Request()

    return await request
        .input('email', sql.VarChar, email)
        .input('password', sql.VarChar, password)
        .query(`
            select * from Users
            where email = @email and password = @password
            `)
}