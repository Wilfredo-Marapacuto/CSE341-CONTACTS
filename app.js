require("dotenv").config();

const express = require("express");
const session = require("express-session");
const passport = require("./config/passport");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json");

const db = require("./db/connect");
const authRoutes = require("./routes/auth");
const contactsRoutes = require("./routes/contacts");
const usersRoutes = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 8080;

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const allowedOrigins = [
    "http://localhost:8080",
    "https://cse341-contacts-hpi3.onrender.com",
  ];

  const origin = req.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/auth", authRoutes);
app.use("/contacts", contactsRoutes);
app.use("/users", usersRoutes);

app.get("/", (req, res) => {
  if (req.isAuthenticated()) {
    return res.status(200).send(`
      <h1>Welcome to CSE341 Contacts API!</h1>
      <p>You are logged in as ${req.user.displayName}.</p>
      <p><a href="/auth/status">View authentication status</a></p>
      <p><a href="/api-docs">Open Swagger documentation</a></p>
      <p><a href="/auth/logout">Log out</a></p>
    `);
  }

  return res.status(200).send(`
    <h1>Welcome to CSE341 Contacts API!</h1>
    <p>You are not logged in.</p>
    <p><a href="/auth/google">Log in with Google</a></p>
    <p><a href="/api-docs">Open Swagger documentation</a></p>
  `);
});

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found.",
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: "Internal server error.",
  });
});

db.initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Connected to DB and listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err.message);
  });