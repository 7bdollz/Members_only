const getHomepage=(req,res)=>
{
    res.locals.user = req.user
    if(req.user)
    {
        req.session.viewCount = req.session.viewCount +1
    }
    res.locals.viewCount = req.session.viewCount
    console.log(req.user)
    res.render("home")
}

export default getHomepage;