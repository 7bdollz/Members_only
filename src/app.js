import express from "express"
import session from "express-session"
import passport from "./config/passport.js"
import path from "path"
import connectPgSimple from "connect-pg-simple"
import pool from "./config/pool.js"
import homeRoute from "./routes/home_route.js"
import signupRoute from "./routes/signup_route.js"
import loginRoute from "./routes/login_route.js"
import logoutRoute from "./routes/logout_route.js"
import sendMessageRoute from "./routes/send_message_route.js"
import memberRoute from "./routes/member_route.js"
import isAdminRouter from "./routes/admin_route.js"
import deleteRouter from "./routes/delete_route.js"

const app = express()
const pgSimple = connectPgSimple(session)
app.set("views",path.join(import.meta.dirname,"views"))
app.set("view engine","ejs")

app.use(express.static(path.join(import.meta.dirname, "../public")))
app.disable("x-powered-by")
app.use(express.urlencoded({extended:false}))
app.use(express.json())
app.use(session(
    {
        store:new pgSimple({pool:pool,tableName:"user_session",createTableIfMissing:true}),
        secret:process.env.SESSION_SECRET,
        resave:false,
        saveUninitialized:false,
        cookie:{
            httpOnly:true,
            sameSite:"lax",
            secure:process.env.NODE_ENV=="production",
            maxAge:1000*60*60*24
        }
    }
))
app.use(passport.initialize())
app.use(passport.session())

app.use((req,res,next)=>
{
    res.locals.user = req.user||null
    res.locals.errors = {}
    res.locals.passwordError = false
    res.locals.member = req.user?req.user.member:false
    res.locals.isAdmin = req.user?req.user.admin:false
    next()
})
app.use("/",homeRoute)
app.use("/signup",signupRoute)
app.use("/login",loginRoute)
app.use("/logout",logoutRoute)
app.use("/sendmessage",sendMessageRoute)
app.use("/member",memberRoute)
app.use("/isAdmin",isAdminRouter)
app.use("/delete",deleteRouter)

const port = Number(process.env.PORT)
app.listen(port,(error)=>
{
    if(error)
    {
        throw error
    }
    console.log(`server running on port :${port}`)
})
