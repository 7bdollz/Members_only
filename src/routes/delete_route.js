import { Router } from "express";
import deleteController from "../controllers/delete_controller.js";

const deleteRouter = Router()

deleteRouter.post("/:id",deleteController)

export default deleteRouter