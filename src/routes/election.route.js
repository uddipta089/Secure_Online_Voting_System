import express from "express";
import {
  createElection,
  deleteElectionById,
  getAllElections,
  getElectionById,
  updateElectionById,
} from "../controllers/election.controller.js";

const router = express.Router();

router.post("/create-election", createElection);
router.get("/get-all-election", getAllElections);
router.get("/get-election-details/:id", getElectionById);
router.delete("/delete-election/:id", deleteElectionById);
router.put("/update-election/:id", updateElectionById);

export default router;
