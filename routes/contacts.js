const express = require("express");
const router = express.Router();

const contactsController = require("../controllers/contacts");
const { isAuthenticated } = require("../middleware/auth");

router.get(
  "/",
  /*
    #swagger.tags = ["Contacts"]
    #swagger.summary = "Get all contacts"
    #swagger.description = "Returns every contact stored in MongoDB."
    #swagger.responses[200] = {
      description: "Contacts retrieved successfully."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  contactsController.getAll
);

router.get(
  "/:id",
  /*
    #swagger.tags = ["Contacts"]
    #swagger.summary = "Get one contact"
    #swagger.description = "Returns one contact using its MongoDB ObjectId."
    #swagger.parameters["id"] = {
      in: "path",
      description: "Contact ID",
      required: true,
      type: "string"
    }
    #swagger.responses[200] = {
      description: "Contact retrieved successfully."
    }
    #swagger.responses[400] = {
      description: "Invalid contact ID."
    }
    #swagger.responses[404] = {
      description: "Contact not found."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  contactsController.getSingle
);

router.post(
  "/",
  isAuthenticated,
  /*
    #swagger.tags = ["Contacts"]
    #swagger.summary = "Create a contact"
    #swagger.description = "Creates a contact. Google OAuth authentication is required."
    #swagger.security = [{
      "googleOAuth": ["profile", "email"]
    }]
    #swagger.parameters["body"] = {
      in: "body",
      description: "Contact data",
      required: true,
      schema: {
        $firstName: "Carlos",
        $lastName: "Rodriguez",
        $email: "carlos.rodriguez@example.com",
        $favoriteColor: "Blue",
        $birthday: "1990-06-15"
      }
    }
    #swagger.responses[201] = {
      description: "Contact created successfully."
    }
    #swagger.responses[400] = {
      description: "Validation failed."
    }
    #swagger.responses[401] = {
      description: "Authentication required."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  contactsController.createContact
);

router.put(
  "/:id",
  isAuthenticated,
  /*
    #swagger.tags = ["Contacts"]
    #swagger.summary = "Update a contact"
    #swagger.description = "Updates a contact. Google OAuth authentication is required."
    #swagger.security = [{
      "googleOAuth": ["profile", "email"]
    }]
    #swagger.parameters["id"] = {
      in: "path",
      description: "Contact ID",
      required: true,
      type: "string"
    }
    #swagger.parameters["body"] = {
      in: "body",
      description: "Updated contact data",
      required: true,
      schema: {
        $firstName: "Carlos",
        $lastName: "Rodriguez",
        $email: "carlos.updated@example.com",
        $favoriteColor: "Orange",
        $birthday: "1990-06-15"
      }
    }
    #swagger.responses[204] = {
      description: "Contact updated successfully."
    }
    #swagger.responses[400] = {
      description: "Invalid contact ID or validation failed."
    }
    #swagger.responses[401] = {
      description: "Authentication required."
    }
    #swagger.responses[404] = {
      description: "Contact not found."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  contactsController.updateContact
);

router.delete(
  "/:id",
  isAuthenticated,
  /*
    #swagger.tags = ["Contacts"]
    #swagger.summary = "Delete a contact"
    #swagger.description = "Deletes a contact. Google OAuth authentication is required."
    #swagger.security = [{
      "googleOAuth": ["profile", "email"]
    }]
    #swagger.parameters["id"] = {
      in: "path",
      description: "Contact ID",
      required: true,
      type: "string"
    }
    #swagger.responses[200] = {
      description: "Contact deleted successfully."
    }
    #swagger.responses[400] = {
      description: "Invalid contact ID."
    }
    #swagger.responses[401] = {
      description: "Authentication required."
    }
    #swagger.responses[404] = {
      description: "Contact not found."
    }
    #swagger.responses[500] = {
      description: "Internal server error."
    }
  */
  contactsController.deleteContact
);

module.exports = router;