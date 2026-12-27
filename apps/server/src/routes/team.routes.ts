import express from "express"
import checkUser from "../middlewares/auth.middleware.js"
import { createTeamController, getTeamsController } from "../controller/team.controller.js"
const teamRouter = express.Router()


teamRouter.post("/",checkUser, createTeamController)
teamRouter.get("/",checkUser, getTeamsController)



export default teamRouter
