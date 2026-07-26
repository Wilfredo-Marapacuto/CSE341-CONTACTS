const express = require("express");
const router = express.Router();

const usersController = require("../controllers/users");
const { isAuthenticated } = require("../middleware/auth");

router.get(
  "/",
  /*
    #swagger.tags = ["Users"]
    #swagger.summary = "Get all users"
    #swagger.description = "Returns every user stored in MongoDB."
    #swagger.responses[200] = {
      description: "Users retrieved successfully."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  usersController.getAll
);

router.get(
  "/:id",
  /*
    #swagger.tags = ["Users"]
    #swagger.summary = "Get one user"
    #swagger.description = "Returns one user using its MongoDB ObjectId."
    #swagger.parameters["id"] = {
      in: "path",
      description: "User ID",
      required: true,
      type: "string"
    }
    #swagger.responses[200] = {
      description: "User retrieved successfully."
    }
    #swagger.responses[400] = {
      description: "Invalid user ID."
    }
    #swagger.responses[404] = {
      description: "User not found."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  usersController.getSingle
);

router.post(
  "/",
  isAuthenticated,
  /*
    #swagger.tags = ["Users"]
    #swagger.summary = "Create a user"
    #swagger.description = "Creates a user. Google OAuth authentication is required."
    #swagger.security = [{
      "googleOAuth": ["profile", "email"]
    }]
    #swagger.parameters["body"] = {
      in: "body",
      description: "User data",
      required: true,
      schema: {
        $googleId: "test-user-001",
        $displayName: "Test User",
        firstName: "Test",
        lastName: "User",
        $email: "test.user001@example.com",
        profilePhoto: "",
        provider: "google",
        role: "user",
        lastLogin: "2026-07-26T17:30:00.000Z"
      }
    }
    #swagger.responses[201] = {
      description: "User created successfully."
    }
    #swagger.responses[400] = {
      description: "Validation failed or duplicate Google ID."
    }
    #swagger.responses[401] = {
      description: "Authentication required."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  usersController.createUser
);

router.put(
  "/:id",
  isAuthenticated,
  /*
    #swagger.tags = ["Users"]
    #swagger.summary = "Update a user"
    #swagger.description = "Updates a user. Google OAuth authentication is required."
    #swagger.security = [{
      "googleOAuth": ["profile", "email"]
    }]
    #swagger.parameters["id"] = {
      in: "path",
      description: "User ID",
      required: true,
      type: "string"
    }
    #swagger.parameters["body"] = {
      in: "body",
      description: "Updated user data",
      required: true,
      schema: {
        $googleId: "test-user-001",
        $displayName: "Test User Updated",
        firstName: "Test",
        lastName: "User",
        $email: "test.user001@example.com",
        profilePhoto: "",
        provider: "google",
        role: "admin",
        lastLogin: "2026-07-26T17:30:00.000Z"
      }
    }
    #swagger.responses[204] = {
      description: "User updated successfully."
    }
    #swagger.responses[400] = {
      description: "Invalid user ID, validation failed, or duplicate Google ID."
    }
    #swagger.responses[401] = {
      description: "Authentication required."
    }
    #swagger.responses[404] = {
      description: "User not found."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  usersController.updateUser
);

router.delete(
  "/:id",
  isAuthenticated,
  /*
    #swagger.tags = ["Users"]
    #swagger.summary = "Delete a user"
    #swagger.description = "Deletes a user. Google OAuth authentication is required."
    #swagger.security = [{
      "googleOAuth": ["profile", "email"]
    }]
    #swagger.parameters["id"] = {
      in: "path",
      description: "User ID",
      required: true,
      type: "string"
    }
    #swagger.responses[200] = {
      description: "User deleted successfully."
    }
    #swagger.responses[400] = {
      description: "Invalid user ID."
    }
    #swagger.responses[401] = {
      description: "Authentication required."
    }
    #swagger.responses[404] = {
      description: "User not found."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  usersController.deleteUser
);

module.exports = router;