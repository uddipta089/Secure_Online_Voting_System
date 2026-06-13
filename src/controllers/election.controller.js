import db from "../models/index.js";

const { Election, Team } = db;

export const createElection = async (req, res) => {
  try {
    const { name, description = "", participatingTeams = [] } = req.body;
    if (!name) {
      return res.status(400).json({ mesage: "Name is required" });
    }

    const electionCode = Date.now() + "";

    let election = await Election.create({
      name,
      description,
      electionCode,
      participatingTeams,
    });

    return res.status(201).json({
      message: "Election created succcessfully",
      election,
    });
  } catch (error) {
    console.log("error==>createElection", error);
  }
};

export const getAllElections = async (req, res) => {
  try {
    const elections = await Election.find({});
    return res.status(201).json({
      message: "Elections fetched succcessfully",
      elections,
    });
  } catch (error) {
    console.log("error==>getAllElections", error);
  }
};

export const getElectionById = async (req, res) => {
  try {
    const electionId = req.params?.id;
    const election = await Election.findById(electionId);

    if (!election) {
      return res.status(400).json({
        mesage: `Election does not exist with this code:${electionId}`,
      });
    }

    return res.status(201).json({
      message: "Election fetched succcessfully",
      election,
    });
  } catch (error) {
    console.log("error==>getTeamDetailsByCode", error);
  }
};

export const deleteElectionById = async (req, res) => {
  try {
    const electionId = req.params?.id;
    const election = await Election.findByIdAndDelete(electionId);

    if (!election) {
      return res.status(400).json({
        mesage: `Election does not exist with this code:${electionId}`,
      });
    }

    return res.status(201).json({
      message: "Election deleted succcessfully",
      election,
    });
  } catch (error) {
    console.log("error==>deleteTeamByCode", error);
  }
};

export const updateElectionById = async (req, res) => {
  try {
    const electionId = req.params.teamId;
    const { payload } = req.body;

    let oldElection = await Election.findById(electionId);

    if (!oldElection) {
      return res
        .status(400)
        .json({ mesage: "Election does not exist with the given id" });
    }

    let payloadForUpdate = {};
    let allowedKeys = {
      name: true,
      description: true,
      participatingTeams: true,
    };
    for (const key in payload) {
      if (allowedKeys?.[key]) {
        payloadForUpdate[key] = payload?.[key];
      }
    }

    const updatedElection = await Election.findByIdAndUpdate(
      electionId,
      { ...payloadForUpdate },
      {
        new: true,
      }
    );

    return res.status(201).json({
      message: "Election updated successfully succcessfully",
      election: updatedElection,
    });
  } catch (error) {
    console.log("error==>updateElectionById", error);
  }
};
