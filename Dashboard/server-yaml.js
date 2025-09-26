// server-yaml.js
const express = require("express");
const yaml = require("js-yaml"); // npm install js-yaml
const fs = require("fs");        // ✅ added this
const app = express();
const port = 3002;

const dbFile = "./db.yml";

// Route to serve YAML data
app.get("/", (req, res) => {
  try {
    const fileContents = fs.readFileSync(dbFile, "utf8"); // ✅ now works
    const data = yaml.load(fileContents); // Parse YAML -> JS object
    res.type("text/yaml");
    res.send(yaml.dump(data)); // Dump back to YAML for clean display
  } catch (err) {
    console.error("Error reading db.yml:", err);
    res.status(500).send("Error reading db.yml");
  }
});

// Start server
app.listen(port, () => {
  console.log(`✅ YAML server running at http://localhost:${port}`);
});
