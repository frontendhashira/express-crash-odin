const express = require("express");
const app = express();

const path = require("node:path");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const links = [
	{ href: "/", text: "Home" },
	{ href: "about", text: "About" },
];

const users = ["Rose", "Cake", "Biff"];
app.get("/", (req, res) => {
	res.render("index", { title: "home", links: links, users: users });
});

app.get("/about", (req, res) => {
	res.render("about", { title: "about us", links: links });
});

app.use((err, _req, res, _next) => {
	console.error(err);
	res.status(err.statusCode || 500).send(err.message);
});

const PORT = 8000;
app.listen(PORT, (error) => {
	if (error) throw error;
	console.log(`listening on port ${PORT}!`);
});
