import express from "express"
import checkUser from "../middlewares/auth.middleware.js"
import { createTeamController, getTeamsController, createTeamInviteLinkController, getTeamInviteLinkDataController, joinTeamController } from "../controller/team.controller.js"
const teamRouter = express.Router()


teamRouter.post("/",checkUser, createTeamController)
teamRouter.get("/",checkUser, getTeamsController)

teamRouter.post("/:teamId/create-invite-link",checkUser ,createTeamInviteLinkController)

teamRouter.get("/invites/:inviteCode",getTeamInviteLinkDataController)
teamRouter.post("/invites/:inviteCode/join", checkUser, joinTeamController)


export default teamRouter
