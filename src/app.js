// src/app.js
const express = require("express");
const { hexToRgb } = require("./hex");

const app = express();

// Reitti: GET /api/hex-to-rgb?hex=#ff00aa
app.get("/api/hex-to-rgb", (req, res) => {
  const { hex } = req.query;

  try {
    const rgb = hexToRgb(hex);
    const normalizedHex = hex.startsWith("#") ? hex : `#${hex}`;

    res.json({
      hex: normalizedHex,
      rgb,
    });
  } catch (err) {
    // Palautetaan selkeä virhe, jos syöte on väärä
    res.status(400).json({
      error: err.message, // "InvalidHex"
      example: "/api/hex-to-rgb?hex=%23ff00aa",
    });
  }
});

module.exports = { app };
