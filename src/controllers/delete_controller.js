import pool from "../config/pool.js";

const deleteController=async(req,res,next)=>
{
    const messageId = req.params.id
    try
    {
        console.log(`messsage:${messageId}`)
        await pool.query("DELETE FROM messages WHERE id = $1",[messageId])
        console.log("done")
        res.redirect("/")
    }
    catch(err)
    {
        next(err)
    }
}

export default deleteController