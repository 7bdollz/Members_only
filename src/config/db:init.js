import pool from "./pool.js";

const SQL = `CREATE TABLE  IF NOT EXISTS users(id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,firstname VARCHAR(225),lastname VARCHAR(225),username VARCHAR(225) NOT NULL UNIQUE,password VARCHAR(225) NOT NULL,member BOOL DEFAULT FALSE,admin BOOL DEFAULT FALSE);
CREATE TABLE IF NOT EXISTS messages (id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,user_id INT NOT NULL,content TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW(), CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE); 
ALTER TABLE messages ADD COLUMN IF NOT EXISTS title VARCHAR(225);
`

const createTables=async()=>
{
    const client = await pool.connect()
    try
    {
        await client.query("BEGIN")
        await client.query(SQL)
        await client.query("COMMIT")

        console.log("all tables created succesfully!")
    }catch(error)
    {
        await client.query("ROLLBACK")
        console.error("Error creating tables: ",error.message)
        process.exitCode = 1
    }
    finally
    {
        client.release()
        await pool.end()
    }
}

createTables()
