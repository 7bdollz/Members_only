import pool from "../config/pool.js"
const homepageController=async (req,res)=>
{
    const {rows} = await pool.query("SELECT messages.title,messages.content,messages.id,users.username FROM users JOIN messages ON users.id = messages.user_id")
    const messages = rows
    console.log(messages)
    res.locals.messages = messages
    console.log(req.user)
    return res.render("home")
}

export default homepageController