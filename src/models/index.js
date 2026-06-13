import { Election } from "./Election.js";
import { Team } from "./Team.js";
import { User } from "./User.js";
import { Vote } from "./VoteSchema.js";

const db = {
  User,
  Team,
  Election,
  Vote,
};

export default db;
