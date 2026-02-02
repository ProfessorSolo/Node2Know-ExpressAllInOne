"use strict";

/**
 * Node2Know — Express All-in-One (Bare Bones)
 *
 * This is a “reference app” that stitches together the Express fundamentals:
 * - morgan logging
 * - static assets (public/)
 * - routers (pages + api)
 * - sendFile for pages
 * - urlencoded body parsing for forms
 * - JSON API reading from disk (fs + path)
 * - status codes (400, 404, 500)
 * - unhandled route handler (catch-all)
 *
 * It's intentionally small and readable so students can use it as a lifeline
 * during A01 without it turning into a framework zoo.
 */

const express = require("express");
const morgan = require("morgan");

const pageRouter = require("./routes/pageRouter");
const apiRouter = require("./routes/apiRouter");

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(morgan("dev"));

// Parse form data (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// Serve static assets (CSS/JS/images)
app.use(express.static("public"));

// --- Routers ---
app.use("/", pageRouter);
app.use("/api", apiRouter);

// --- Unhandled routes (404) ---
app.all("*", (req, res) => {
  res.status(404).send("404: You seem to be off the map, friend.");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
