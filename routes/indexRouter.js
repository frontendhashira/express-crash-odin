const { Router } = require("express");

const appRouter = Router();

appRouter.get("/", (_req, res) => res.send("Hello, world!"));

module.exports = appRouter;
