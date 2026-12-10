import { Router } from "express";
import memberController from "../controllers/member_controller.js";

const memberRoute = Router()

memberRoute.post("/",memberController)

export default memberRoute