import mongoose from "mongoose";

export const handleMongoDbConnections = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/voting_system");
    console.log("Database connected");
  } catch (error) {
    console.log("Error while connecting to DB", error);
  }
};
