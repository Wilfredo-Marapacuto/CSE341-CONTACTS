const swaggerAutogen = require("swagger-autogen")();

const doc = {
  info: {
    title: "CSE341 Contacts API",
    description: "API documentation for the Contacts project",
    version: "1.0.0",
  },
  host: "localhost:8080",
  basePath: "/",
  schemes: ["http"],
};

const outputFile = "./swagger.json";
const endpointsFiles = ["./app.js"];

swaggerAutogen(outputFile, endpointsFiles, doc);