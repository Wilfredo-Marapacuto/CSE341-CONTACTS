const express = require("express");
const passport = require("../config/passport");

const router = express.Router();

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/auth/login-failed",
  }),
  (req, res) => {
    res.redirect("/");
  }
);

router.get("/status", (req, res) => {
  if (req.isAuthenticated()) {
    return res.status(200).json({
      authenticated: true,
      user: req.user,
    });
  }

  res.status(200).json({
    authenticated: false,
  });
});

router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.session.destroy(() => {
      res.redirect("/");
    });
  });
});

router.get("/login-failed", (req, res) => {
  res.status(401).json({
    message: "Authentication failed.",
  });
});

module.exports = router;