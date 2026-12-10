import { body } from "express-validator";

const  validator = [
    body("firstname")
    .if((value,{req})=>req.baseUrl === "/signup")
    .trim()
    .notEmpty()
    .withMessage("cannot be empty")
    .isAlpha()
    .withMessage("must contain only alpahabets"),
    body("lastname")
    .if((value,{req})=>req.baseUrl === "/signup")
    .trim()
    .notEmpty()
    .withMessage("cannot be empty")
    .isAlpha()
    .withMessage("must contain only alpahabets"),
    body("username")
    .trim()
    .notEmpty()
    .withMessage("cannot be empty"),
    body("password")
    .isLength({min:5,max:10})
    .withMessage("password must not be less than 5")
]

export default  validator