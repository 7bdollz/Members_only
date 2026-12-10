import pool from "../config/pool.js";

const memberController = async(req,res,next)=>
{
    const passcode = req.body.passcode
    if(req.user)
    {
        const userId = req.user.id
        if(passcode == 1234)
        {
            try
            {
                await pool.query("UPDATE users SET member = $1 WHERE id = $2",[true,userId])
                return res.redirect("/")
            }
            catch(error)
            {
                return next(error)
            }
        }
    }
    res.redirect("/")
}

export default memberController