import express from "express"
import checkUser from "../middlewares/auth.middleware.js"
import { createTeamController } from "../controller/team.controller.js"
const teamRouter = express.Router()


teamRouter.post("/",checkUser, createTeamController)




export default teamRouter
