import pg from "pg"
import fs from "fs"

const dbString = process.env.NODE_ENV != "development"?process.env.CLUB_DATABASE:process.env.DATABASE_URL
console.log(dbString)

const {Pool} = pg
const pool = process.env.NODE_ENV==="production"? new Pool({
    connectionString:dbString,
    ssl: {
        ca: fs.readFileSync("src/config/ca.pem", "utf8"),
        rejectUnauthorized: true,
    }
}):new Pool({
    connectionString:dbString
})

export default pool