// src/hex.js
// Muuntaa hex-värin RGB:ksi. Tehty erilliseen tiedostoon, jotta sitä on helppo testata.

function hexToRgb(hex) {
  if (typeof hex !== "string") {
    throw new Error("InvalidHex");
  }

  // Salli muodot: "#ff00aa" tai "ff00aa"
  const cleaned = hex.startsWith("#") ? hex.slice(1) : hex;

  // Vain 6-merkkinen heksa tässä toteutuksessa (helpoin ja selkein)
  const valid = /^[0-9a-fA-F]{6}$/.test(cleaned);
  if (!valid) {
    throw new Error("InvalidHex");
  }

  const r = parseInt(cleaned.slice(0, 2), 16);
  const g = parseInt(cleaned.slice(2, 4), 16);
  const b = parseInt(cleaned.slice(4, 6), 16);

  return { r, g, b };
}

module.exports = { hexToRgb };
