const authmidware=(req,res,next)=>
{
    if(req.isAuthenthicated())
    {
        return next()
    }
    res.render("unauthorized")
}

export default authmidware