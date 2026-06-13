import mongoose from "mongoose";
const { Schema } = mongoose;

const voteSchema = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  electionCode: {
    type: String,
    required: true,
  },
  votedTo: {
    type: String,
    required: true,
  },
  votedAt: {
    type: Date,
    default: Date.now(),
  },
});

export const Vote = mongoose.model("Vote", voteSchema);
