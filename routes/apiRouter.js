"use strict";

const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const THINGS_FILE = path.join(__dirname, "..", "data", "things.json");

// GET /api/things -> only active things
router.get("/things", (req, res) => {
  fs.readFile(THINGS_FILE, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to read data" });
    }

    try {
      const allThings = JSON.parse(data).things;
      const activeThings = allThings.filter(t => t.status === true);
      res.json(activeThings);
    } catch (parseErr) {
      console.error(parseErr);
      res.status(500).json({ error: "Failed to parse data" });
    }
  });
});

// GET /api/things/:id -> single thing
router.get("/things/:id", (req, res) => {
  const thingId = req.params.id;

  fs.readFile(THINGS_FILE, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to read data" });
    }

    try {
      const allThings = JSON.parse(data).things;
      const thing = allThings.find(t => t.id === thingId);

      if (!thing) {
        return res.status(404).json({ error: "Thing not found" });
      }

      res.json(thing);
    } catch (parseErr) {
      console.error(parseErr);
      res.status(500).json({ error: "Failed to parse data" });
    }
  });
});

module.exports = router;
