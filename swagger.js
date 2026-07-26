const swaggerAutogen = require("swagger-autogen")();

const doc = {
  info: {
    title: "CSE341 Contacts API",
    description:
      "API documentation for the CSE341 Contacts project. Protected POST, PUT, and DELETE routes require a valid Google OAuth browser session.",
    version: "2.0.0",
  },
  host: "cse341-contacts-hpi3.onrender.com",
  basePath: "/",
  schemes: ["https"],
  tags: [
    {
      name: "Authentication",
      description: "Google OAuth login, logout, callback, and session status.",
    },
    {
      name: "Contacts",
      description: "CRUD operations for contacts.",
    },
    {
      name: "Users",
      description: "CRUD operations for users.",
    },
  ],
  securityDefinitions: {
    googleOAuth: {
      type: "oauth2",
      flow: "accessCode",
      authorizationUrl: "https://accounts.google.com/o/oauth2/v2/auth",
      tokenUrl: "https://oauth2.googleapis.com/token",
      scopes: {
        profile: "Read the authenticated user's basic profile.",
        email: "Read the authenticated user's email address.",
      },
    },
  },
};

const outputFile = "./swagger.json";
const endpointsFiles = ["./app.js"];

swaggerAutogen(outputFile, endpointsFiles, doc);