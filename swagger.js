const swaggerAutogen = require("swagger-autogen")();

const doc = {
  info: {
    title: "CSE341 Contacts API",
    description: "API documentation for the Contacts project",
    version: "1.0.0",
  },
  host: "cse341-contacts-hpi3.onrender.com",
  basePath: "/",
  schemes: ["https"],
};

const outputFile = "./swagger.json";
const endpointsFiles = ["./app.js"];

swaggerAutogen(outputFile, endpointsFiles, doc);