import { Router } from "express";
import isAdminController from "../controllers/admin_controller.js";

const isAdminRouter = Router()

isAdminRouter.post("/",isAdminController)

export default isAdminRouter