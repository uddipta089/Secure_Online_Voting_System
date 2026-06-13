import db from "../models/index.js";
import bcrypt from "bcryptjs";
const { Team, Vote, Election } = db;

export const handleCastUserVotes = async (req, res) => {
  try {
    const { userId, electionCode, votedTo } = req.body;

    if (!userId || !electionCode || !votedTo) {
      return res
        .status(400)
        .json({ mesage: "Some mandatory fields are missing" });
    }

    const election = await Election.findOne({
      electionCode,
    });

    if (!election) {
      return res.status(400).json({ mesage: "No such election exist" });
    }

    const team = await Team.findById(votedTo);
    if (!team) {
      return res.status(400).json({ mesage: "No such team exist" });
    }

    if (!election.participatingTeams?.includes(votedTo)) {
      return res
        .status(400)
        .json({ mesage: "Team is not participating in the elections" });
    }

    const vote = await Vote.findOne({ userId, electionCode });
    if (vote) {
      return res.status(400).json({ mesage: "User has already voted" });
    }

    const saltRounds = 10;
    const hash = bcrypt.hashSync(votedTo, 10);

    const newVote = await Vote.create({
      userId,
      electionCode,
      votedTo: hash,
    });

    return res.status(200).json({ mesage: "User  voted successfully" });
  } catch (error) {
    console.log("error==>", error);
  }
};

export const handleVoteCalculation = async (req, res) => {
  try {
    const electionCode = req.params.electionCode;

    if (!electionCode) {
      return res.status(400).json({
        mesage: "Missing election code",
      });
    }

    const election = await Election.findOne({
      electionCode,
    }).populate("participatingTeams");

    if (!election) {
      return res.status(400).json({
        mesage: "Invalid election code",
      });
    }
    const teams = election?.participatingTeams || [];
    const teamMapper = {};
    for (let i = 0; i < teams?.length; i++) {
      teamMapper[teams?.[i]?._id] = { ...teams?.[i]?._doc, voteCount: 0 };
    }

    const votes = await Vote.find({
      electionCode,
    });

    for (let i = 0; i < votes?.length; i++) {
      const hasedVotedTo = votes?.[i]?.votedTo;
      for (let j = 0; j < teams?.length; j++) {
        const id = teams?.[j]?.id + "";
        const comparison = bcrypt.compareSync(id, hasedVotedTo);
        if (comparison) {
          teamMapper[id] = {
            ...teamMapper?.[id],
            voteCount: teamMapper?.[id]?.voteCount + 1,
          };
        }
      }
    }

    return res.status(200).json({
      results: Object.values(teamMapper),
    });
  } catch (error) {
    console.log("error==>handleVoteCalculation", error);
  }
};
