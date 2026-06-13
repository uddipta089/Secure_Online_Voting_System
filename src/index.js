import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { handlePassportConfig } from "./config/passport.config.js";
import authRoute from "./routes/auth.route.js";
import teamRoute from "./routes/team.route.js";
import electionRoute from "./routes/election.route.js";
import voteRoute from "./routes/vote.route.js";
import { handleMongoDbConnections } from "./config/mongo.config.js";
const app = express();
app.use(express.json());
app.use(authRoute);
app.use(teamRoute);
app.use(electionRoute);
app.use(voteRoute);
//add the passport config
handleMongoDbConnections();
handlePassportConfig();
app.listen(5000, async () => {
  console.log("server started at port 5000");
});
