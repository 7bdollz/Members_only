import pool from "./pool.js";

const SQL = `CREATE TABLE users(id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,firstname VARCHAR(225),lastname VARCHAR(225),username VARCHAR(225) NOT NULL UNIQUE,password VARCHAR(225) NOT NULL,member BOOL DEFAULT FALSE,admin BOOL DEFAULT FALSE)
CREATE TABLE messages (id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,user_id INT NOT NULL,content TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW(), CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE) 
`

const createTables=async()=>
{
    try
    {
        await pool.query("BEGIN")
        await pool.query(SQL)
        await pool.query("COMMIT")

        console.log("all tables created succesfully!")
    }catch(error)
    {
        await pool.query("ROLLBACK")
        console.error("Error creating tables: ",error.message)
        process.exitCode = 1
    }
    finally
    {
        await pool.end()
    }
}

createTables()
