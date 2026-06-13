import express from "express";
import {
  handleCastUserVotes,
  handleVoteCalculation,
} from "../controllers/vote.controller.js";
import { checkUserAuth } from "../middleware/index.js";

const router = express.Router();

router.post("/cast-vote", checkUserAuth, handleCastUserVotes);
router.get(
  "/get-team-votes/:electionCode",

  handleVoteCalculation
);

export default router;
