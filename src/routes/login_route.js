import { Router } from "express";
import getLoginpageController from "../controllers/login_page_controller.js";
import passport from "../config/passport.js";

const loginRoute = Router()

loginRoute.get("/",getLoginpageController)
loginRoute.post("/",passport.authenticate("local",{
        successRedirect:"/",
        failureRedirect:"/login",
        failureMessage:true
    }))

export default loginRoute