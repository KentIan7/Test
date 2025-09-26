// server-xml.js
const express = require("express");
const fs = require("fs"); // ✅ add this line
const app = express();
const port = 3001;

// Path to your db.xml file
const dbFile = "./db.xml";

// Route to serve XML data
app.get("/", (req, res) => {
  fs.readFile(dbFile, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading db.xml:", err);
      res.status(500).send("<error>Error reading db.xml</error>");
      return;
    }

    // Send as XML
    res.type("application/xml");
    res.send(data);
  });
});

// Start server
app.listen(port, () => {
  console.log(`✅ XML server running at http://localhost:${port}`);
});
