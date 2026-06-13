import express from "express";
import {
  createTeam,
  deleteTeamByCode,
  getAllTeam,
  getTeamDetailsByCode,
  updatedTeam,
} from "../controllers/team.controller.js";
import { checkUserAuth } from "../middleware/index.js";

const router = express.Router();

router.post("/create-team", checkUserAuth, createTeam);
router.get("/get-all-teams", checkUserAuth, getAllTeam);
router.get("/get-team-details/:code", checkUserAuth, getTeamDetailsByCode);
router.delete("/delete-team/:code", checkUserAuth, deleteTeamByCode);
router.put("/update-team/:teamId", checkUserAuth, updatedTeam);

export default router;
