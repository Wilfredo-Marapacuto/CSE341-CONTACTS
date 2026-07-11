const mongodb = require("../db/connect");
const { ObjectId } = require("mongodb");

const getAll = async (req, res) => {
  try {
    const result = await mongodb.getDb().collection("contacts").find();
    const contacts = await result.toArray();

    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getSingle = async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const contact = await mongodb
      .getDb()
      .collection("contacts")
      .findOne({ _id: contactId });

    if (!contact) {
      return res.status(404).json({ message: "Contact not found." });
    }

    res.status(200).json(contact);
  } catch (err) {
    res.status(400).json({ message: "Invalid contact ID." });
  }
};

const createContact = async (req, res) => {
  try {
    const { firstName, lastName, email, favoriteColor, birthday } = req.body;

    if (!firstName || !lastName || !email || !favoriteColor || !birthday) {
      return res.status(400).json({
        message:
          "All fields are required: firstName, lastName, email, favoriteColor, birthday.",
      });
    }

    const contact = {
      firstName,
      lastName,
      email,
      favoriteColor,
      birthday,
    };

    const result = await mongodb
      .getDb()
      .collection("contacts")
      .insertOne(contact);

    res.status(201).json({ id: result.insertedId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateContact = async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);
    const { firstName, lastName, email, favoriteColor, birthday } = req.body;

    if (!firstName || !lastName || !email || !favoriteColor || !birthday) {
      return res.status(400).json({
        message:
          "All fields are required: firstName, lastName, email, favoriteColor, birthday.",
      });
    }

    const contact = {
      firstName,
      lastName,
      email,
      favoriteColor,
      birthday,
    };

    const result = await mongodb
      .getDb()
      .collection("contacts")
      .replaceOne({ _id: contactId }, contact);

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Contact not found." });
    }

    res.status(204).send();
  } catch (err) {
    res.status(400).json({ message: "Invalid contact ID." });
  }
};

const deleteContact = async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const result = await mongodb
      .getDb()
      .collection("contacts")
      .deleteOne({ _id: contactId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Contact not found." });
    }

    res.status(200).json({ message: "Contact deleted successfully." });
  } catch (err) {
    res.status(400).json({ message: "Invalid contact ID." });
  }
};

module.exports = {
  getAll,
  getSingle,
  createContact,
  updateContact,
  deleteContact,
};