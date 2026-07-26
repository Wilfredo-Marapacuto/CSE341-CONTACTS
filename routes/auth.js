const express = require("express");
const passport = require("../config/passport");

const router = express.Router();

router.get(
  "/google",
  /*
    #swagger.tags = ["Authentication"]
    #swagger.summary = "Log in with Google"
    #swagger.description = "Redirects the user to Google OAuth for authentication."
    #swagger.responses[302] = {
      description: "Redirect to Google authentication."
    }
  */
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  /*
    #swagger.tags = ["Authentication"]
    #swagger.summary = "Google OAuth callback"
    #swagger.description = "Handles the callback from Google after authentication."
    #swagger.responses[302] = {
      description: "Authentication succeeded and the user is redirected."
    }
    #swagger.responses[401] = {
      description: "Authentication failed."
    }
  */
  passport.authenticate("google", {
    failureRedirect: "/auth/login-failed",
  }),
  (req, res) => {
    res.redirect("/");
  }
);

router.get(
  "/status",
  /*
    #swagger.tags = ["Authentication"]
    #swagger.summary = "Get authentication status"
    #swagger.description = "Returns whether the current browser session is authenticated."
    #swagger.responses[200] = {
      description: "Authentication status returned successfully."
    }
  */
  (req, res) => {
    if (req.isAuthenticated()) {
      return res.status(200).json({
        authenticated: true,
        user: req.user,
      });
    }

    return res.status(200).json({
      authenticated: false,
    });
  }
);

router.get(
  "/logout",
  /*
    #swagger.tags = ["Authentication"]
    #swagger.summary = "Log out"
    #swagger.description = "Ends the authenticated session and redirects to the home page."
    #swagger.responses[302] = {
      description: "Session ended and user redirected."
    }
    #swagger.responses[500] = {
      description: "Logout error."
    }
  */
  (req, res, next) => {
    req.logout((err) => {
      if (err) {
        return next(err);
      }

      req.session.destroy(() => {
        res.redirect("/");
      });
    });
  }
);

router.get(
  "/login-failed",
  /*
    #swagger.tags = ["Authentication"]
    #swagger.summary = "Authentication failure"
    #swagger.description = "Returns an error when Google authentication fails."
    #swagger.responses[401] = {
      description: "Authentication failed."
    }
  */
  (req, res) => {
    res.status(401).json({
      message: "Authentication failed.",
    });
  }
);

module.exports = router;