import passport from "passport";
import jwt from "jsonwebtoken";
export const handdleGoogleSignIn = async (req, res) => {
  const html = `
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign in</title>
</head>
<body>
    <h1>Sign in</h1>
    <a href="/auth/google">Sign in with Google</a>
</body>
</html>`;
  res.send(html);
};

export const handleGoogleAuth = async (req, res) => {
  passport.authenticate("google", { scope: ["email", "profile"] })(req, res);
};

export const handleGoogleCallback = async (req, res) => {
  passport.authenticate(
    "google",
    { failureRedirect: "/login" },
    (err, user) => {
      const secretKey = process.env.SECRET_KEY;

      const token = jwt.sign(
        {
          ...user,
        },
        secretKey
      );

      res.redirect(`/user-authenticated?token=${token}`);
    }
  )(req, res);
};

export const handleUserAuthentication = async (req, res) => {
  const query = req.query?.token;
  console.log("totken==>", query);
  res.send(query);
};
