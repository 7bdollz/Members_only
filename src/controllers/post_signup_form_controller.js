import { validationResult } from "express-validator"
import pool from "../config/pool.js"
import bcrypt from "bcryptjs"

const postSignupFormController=async (req,res,next)=>
{
    const errors = validationResult(req)
    if(!errors.isEmpty())
    {
        res.locals.errors = errors.mapped()
        return res.render("signup-form")
    }
    try
    {
        if(!(req.body.password2 == req.body.password))
        {
            res.locals.passwordError = true
            console.log(req.body.password2,req.body.password)
            return res.render("signup-form")
        }
        const hashedPassword = await bcrypt.hash(req.body.password,10)
        await pool.query("INSERT INTO users(firstname,lastname,username,password) VALUES($1,$2,$3,$4)",[req.body.firstname,req.body.lastname,req.body.username,hashedPassword])
    }
    catch(err)
    {
        console.error(err)
        return next(err)
    }
    res.redirect("/login")
}

export default postSignupFormController