const mongoose = require("mongoose");
const User = require("../models/user");

const getAll = async (req, res) => {
  try {
    const users = await User.find();

    return res.status(200).json(users);
  } catch (err) {
    return res.status(500).json({
      message: "Error retrieving users.",
      error: err.message,
    });
  }
};

const getSingle = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID.",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({
      message: "Error retrieving user.",
      error: err.message,
    });
  }
};

const createUser = async (req, res) => {
  try {
    const user = new User({
      googleId: req.body.googleId,
      displayName: req.body.displayName,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      profilePhoto: req.body.profilePhoto,
      provider: req.body.provider || "google",
      role: req.body.role || "user",
      lastLogin: req.body.lastLogin || new Date(),
    });

    const savedUser = await user.save();

    return res.status(201).json({
      id: savedUser._id,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed.",
        errors: Object.values(err.errors).map((error) => error.message),
      });
    }

    if (err.code === 11000) {
      return res.status(400).json({
        message: "A user with this Google ID already exists.",
      });
    }

    return res.status(500).json({
      message: "Error creating user.",
      error: err.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID.",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      {
        googleId: req.body.googleId,
        displayName: req.body.displayName,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        profilePhoto: req.body.profilePhoto,
        provider: req.body.provider,
        role: req.body.role,
        lastLogin: req.body.lastLogin,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(204).send();
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed.",
        errors: Object.values(err.errors).map((error) => error.message),
      });
    }

    if (err.code === 11000) {
      return res.status(400).json({
        message: "A user with this Google ID already exists.",
      });
    }

    return res.status(500).json({
      message: "Error updating user.",
      error: err.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID.",
      });
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json({
      message: "User deleted successfully.",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Error deleting user.",
      error: err.message,
    });
  }
};

module.exports = {
  getAll,
  getSingle,
  createUser,
  updateUser,
  deleteUser,
};