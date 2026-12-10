import pg from "pg"
import fs from "fs"

const {Pool} = pg
const pool = new Pool({
    connectionString:process.env.CLUB_DATABASE,
    ssl: {
        ca: fs.readFileSync("./ca.pem", "utf8"),
        rejectUnauthorized: true,
    }
})

export default pool