import { Pool } from 'pg'


const dbConfig = {
    user: 'postgres',
    host: 'localhost',
    database: 'zombieplus',
    password: 'pwd123',
    port: 5432,
}

export async function execQuery(sqlQuery) {


    try {
        const pool = new Pool(dbConfig)
        const cllient = await pool.connect()

        const result = await cllient.query(sqlQuery)
        return result.rows
    } catch(error) {
    console.log('ERROR EXECUTING QUERY:', error)

    }

}

