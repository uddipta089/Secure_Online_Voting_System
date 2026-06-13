import db from "../models/index.js";

const { Team } = db;

export const createTeam = async (req, res) => {
  try {
    const { name, description = "", email, isActive, code } = req.body;
    if (!name || !email || !code) {
      return res
        .status(400)
        .json({ mesage: "Name ,email and code are required" });
    }

    let team = await Team.findOne({
      code: code.toUpperCase(),
    });
    if (team) {
      return res
        .status(400)
        .json({ mesage: "Team already exist with this code" });
    }

    team = await Team.findOne({
      email,
    });

    if (team) {
      return res
        .status(400)
        .json({ mesage: "Team already exist with this email" });
    }

    team = await Team.create({
      name,
      description,
      email,
      code: code.toUpperCase(),
      isActive: isActive !== undefined ? isActive : true,
    });

    return res.status(201).json({
      message: "Team created succcessfully",
      team,
    });
  } catch (error) {
    console.log("error==>createTeam", error);
  }
};

export const getAllTeam = async (req, res) => {
  try {
    const teams = await Team.find({});
    return res.status(201).json({
      message: "Team fetched succcessfully",
      teams,
    });
  } catch (error) {
    console.log("error==>getAllTeam", error);
  }
};

export const getTeamDetailsByCode = async (req, res) => {
  try {
    const teamCode = req.params?.code;
    const team = await Team.findOne({
      code: teamCode?.toUpperCase(),
    });

    if (!team) {
      return res
        .status(400)
        .json({ mesage: `Team does not exist with this code:${teamCode}` });
    }

    return res.status(201).json({
      message: "Team fetched succcessfully",
      team,
    });
  } catch (error) {
    console.log("error==>getTeamDetailsByCode", error);
  }
};

export const deleteTeamByCode = async (req, res) => {
  try {
    const teamCode = req.params?.code;
    const team = await Team.findOneAndDelete({
      code: teamCode?.toUpperCase(),
    });

    if (!team) {
      return res
        .status(400)
        .json({ mesage: `Team does not exist with this code:${teamCode}` });
    }

    return res.status(201).json({
      message: "Team deleted succcessfully",
      team,
    });
  } catch (error) {
    console.log("error==>deleteTeamByCode", error);
  }
};

export const updatedTeam = async (req, res) => {
  try {
    const teamId = req.params.teamId;
    const { payload } = req.body;

    let oldTeam = await Team.findById(teamId);

    if (!oldTeam) {
      return res
        .status(400)
        .json({ mesage: "Team does not exist with the given id" });
    }

    let payloadForUpdate = {};
    let allowedKeys = {
      name: true,
      email: true,
      code: true,
      description: true,
      isActive: true,
    };
    for (const key in payload) {
      if (allowedKeys?.[key]) {
        payloadForUpdate[key] = payload?.[key];
      }
    }

    if (payloadForUpdate?.email && payloadForUpdate?.email !== oldTeam.email) {
      let team = await Team.findOne({
        email: payloadForUpdate?.email,
      });

      if (team) {
        return res
          .status(400)
          .json({ mesage: "Team already exist with this email" });
      }
    }

    if (
      payloadForUpdate?.code &&
      payloadForUpdate?.code.toUpperCase() !== oldTeam?.code
    ) {
      let team = await Team.findOne({
        code: payloadForUpdate?.code.toUpperCase(),
      });
      if (team) {
        return res
          .status(400)
          .json({ mesage: "Team already exist with this code" });
      }
    }
    console.log("payloadForUpdate", payloadForUpdate);

    const updatedTeam = await Team.findByIdAndUpdate(
      teamId,
      { ...payloadForUpdate },
      {
        new: true,
      }
    );

    return res.status(201).json({
      message: "Team updated successfully succcessfully",
      team: updatedTeam,
    });
  } catch (error) {
    console.log("error==>updatedTeam", error);
  }
};
