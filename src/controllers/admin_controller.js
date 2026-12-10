import pool from "../config/pool.js"

const isAdminController = async(req,res,next)=>
{
    console.log("started")
    const userId = req.user.id
    console.log(userId)
    const passcode = process.env.PASSCODE
    const userCode = req.body.passcode
    if(Number(passcode) == userCode)
    {
        try
        {
            console.log("started query")
            await pool.query("UPDATE users SET admin = $1 WHERE id = $2",[true,userId])
            console.log("done") 
            return res.redirect("/")
        }catch(err)
        {
            console.log(err)
            next(err)
        }
    }
    
}

export default isAdminController