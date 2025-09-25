// routes/authorRouter.js

const { Router } = require("express");
const { getAuthorById } = require("../controllers/authorController");

const authorRouter = Router();

// ... other route handlers
authorRouter.get("/", (_req, res) => res.send("All authors"));
authorRouter.get("/:authorId", getAuthorById);

module.exports = authorRouter;
