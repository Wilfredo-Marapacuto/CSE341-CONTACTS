const mongoose = require("mongoose");
const Contact = require("../models/contact");

const getAll = async (req, res) => {
  try {
    const contacts = await Contact.find();

    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({
      message: "Error retrieving contacts.",
      error: err.message,
    });
  }
};

const getSingle = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid contact ID.",
      });
    }

    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found.",
      });
    }

    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({
      message: "Error retrieving contact.",
      error: err.message,
    });
  }
};

const createContact = async (req, res) => {
  try {
    const contact = new Contact({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      favoriteColor: req.body.favoriteColor,
      birthday: req.body.birthday,
    });

    const savedContact = await contact.save();

    res.status(201).json({
      id: savedContact._id,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed.",
        errors: Object.values(err.errors).map((error) => error.message),
      });
    }

    res.status(500).json({
      message: "Error creating contact.",
      error: err.message,
    });
  }
};

const updateContact = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid contact ID.",
      });
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        favoriteColor: req.body.favoriteColor,
        birthday: req.body.birthday,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedContact) {
      return res.status(404).json({
        message: "Contact not found.",
      });
    }

    res.status(204).send();
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation failed.",
        errors: Object.values(err.errors).map((error) => error.message),
      });
    }

    res.status(500).json({
      message: "Error updating contact.",
      error: err.message,
    });
  }
};

const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid contact ID.",
      });
    }

    const deletedContact = await Contact.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).json({
        message: "Contact not found.",
      });
    }

    res.status(200).json({
      message: "Contact deleted successfully.",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting contact.",
      error: err.message,
    });
  }
};

module.exports = {
  getAll,
  getSingle,
  createContact,
  updateContact,
  deleteContact,
};