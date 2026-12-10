import passport from "passport"
import { Strategy as localStrategy } from "passport-local"
import pool from "./pool.js"
import bcrypt from "bcryptjs"

passport.use(
    new localStrategy(async(username,password,done)=>
    {
        try
        {
            const {rows} = await pool.query("SELECT * FROM users WHERE username = $1",[username])
            console.log(rows)
            const user = rows[0]
            if(!user)
            {
                console.log(`${username} not found`)
                return done(null,false,{message:"invalid username or password"})
            }
            const match = await bcrypt.compare(password,user.password)
            if(!match)
            {
                console.log(`${password} is invalid`)
                return done(null,false,{message:"invalid username or password"})
            }
            return done(null,user)   
        }
        catch(err)
        {
            return done(err)
        }
    })
)

passport.serializeUser((user,done)=>done(null,user.id))

passport.deserializeUser(async(id,done)=>
{
    const {rows} = await pool.query("SELECT id,username,member,admin FROM users WHERE id = $1",[id])
    const user = rows[0]
    return done(null,user)
})

export default passport