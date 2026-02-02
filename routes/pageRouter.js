"use strict";

const express = require("express");
const path = require("path");

const router = express.Router();

// Page routes (sendFile)
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "src", "pages", "index.html"));
});

router.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "src", "pages", "about.html"));
});

router.get("/things", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "src", "pages", "things.html"));
});

router.get("/form", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "src", "pages", "form.html"));
});

router.post("/form", (req, res) => {
  const { name } = req.body;

  // For checkboxes with the same name:
  // - if 1 checked -> string
  // - if many checked -> array
  // - if none checked -> undefined
  const skillsRaw = req.body.skills;

  const skills = Array.isArray(skillsRaw)
    ? skillsRaw
    : skillsRaw
      ? [skillsRaw]
      : [];

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Please provide your name."
    });
  }

  res.json({
    success: true,
    name,
    skills,
    message: `Thanks, ${name}. Logged ${skills.length} skill(s).`
  });
});

module.exports = router;
