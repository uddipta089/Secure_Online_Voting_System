import express from "express";
import {
  handdleGoogleSignIn,
  handleGoogleAuth,
  handleGoogleCallback,
  handleUserAuthentication,
} from "../controllers/user.controller.js";
const router = express.Router();

router.get("/auth/sign-in-google", handdleGoogleSignIn);

router.get("/auth/google", handleGoogleAuth);

router.get("/auth/google/callback", handleGoogleCallback);
router.get("/user-authenticated", handleUserAuthentication);

export default router;
