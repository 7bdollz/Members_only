import { Router } from "express";
import getSignupFormController from "../controllers/get_signup_form_controller.js";
import postSignupFormController from "../controllers/post_signup_form_controller.js";
import validator from "../validator/validator.js";

const signupRoute = Router()

signupRoute.get("/",getSignupFormController)
signupRoute.post("/",validator,postSignupFormController)

export default signupRoute