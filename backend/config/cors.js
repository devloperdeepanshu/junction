function normalizeOrigin(origin = "") {
  return origin.trim().replace(/\/+$/, "");
}

function getAllowedOrigins() {
  const raw = [
    process.env.CLIENT_URL || "https://chaap-junctionn.onrender.com",
    process.env.ADMIN_URL || "https://junction-9jnr.onrender.com",
    "https://localhost",
    "http://localhost",
    "capacitor://localhost",
  ]
    .join(",")
    .split(",")
    .map(normalizeOrigin)
    .filter(Boolean);

  return new Set(raw);
}

function corsOriginValidator(origin, callback) {
  if (!origin) {
    return callback(null, true);
  }

  const allowedOrigins = getAllowedOrigins();
  const normalized = normalizeOrigin(origin);

  if (allowedOrigins.has(normalized)) {
    return callback(null, true);
  }

  return callback(new Error("Not allowed by CORS"));
}

export { getAllowedOrigins, corsOriginValidator };
