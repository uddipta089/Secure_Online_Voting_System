import mongoose from "mongoose";
const { Schema } = mongoose;

const teamSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  code: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  description: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

export const Team = mongoose.model("Team", teamSchema);
