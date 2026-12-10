import pool from "../config/pool.js"

const sendMessageController=async(req,res)=>
{
    const userid = req.user.id
    try
    {
        await pool.query("INSERT INTO messages(user_id,content,title) VALUES($1,$2,$3)",[userid,req.body.content,req.body.title])
        console.log("message sent succefully")
    }
    catch(error)
    {
        throw error
    }
    res.redirect("/")
}

export default sendMessageController