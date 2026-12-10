import { Router } from "express";
import sendMessageController from "../controllers/send_message_controller.js";

const sendMessageRoute = Router()

sendMessageRoute.post("/",sendMessageController)

export default sendMessageRoute
