const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

// ✅ Ensure 'files' folder exists
if (!fs.existsSync("./files")) {
  fs.mkdirSync("./files");
}

app.get("/", (req, res) => {
  fs.readdir("./files", (err, files) => {
    if (err) files = [];
    res.render("index", { files });
  });
});

app.post("/submit", (req, res) => {
  const title = req.body.title.trim().split(" ").join("");
  const detail = req.body.detail;

  fs.writeFile(`./files/${title}.txt`, detail, (err) => {
    if (err) console.error("Error writing file:", err);
    res.redirect("/");
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
