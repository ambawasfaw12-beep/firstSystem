import dotenv from 'dotenv'
import sql from 'mssql'

// this load the .env data to the procces.env and all data will be String
dotenv.config()


const databaseConfig = {
    server: process.env.DB_SERVER,
    password: process.env.DB_PASSWORD,
    pot: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    database: process.env.DB_DATABASE,

    //the extra connection credntial options
    options: {
        encrypt: true,                 // Encrypt the connection
        trustServerCertificate: true,  // Accept local self-signedcertificates
        instanceName: 'SQLEXPRESS01',    // Target a named instance
        connectTimeout: 60000,         // Wait up to 30 seconds to connect
    }
}

export const createConnectionWithDataBase = async () => {
    try {
        await sql.connect(databaseConfig)
        console.log('DataBase is connected')
    }catch(err){
        console.error(err)
    }
}

export default sql