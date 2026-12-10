import { Router } from "express";
import homepageController from "../controllers/hompage_controller.js";


const homeRoute = Router()

homeRoute.get("/",homepageController)

export default homeRoute