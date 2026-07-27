// This middleware runs BEFORE any protected route handler.
// Its job: check that a valid JWT was sent, and if so, attach the user's
// id to req.user so the route handler knows WHO is making the request.

const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  // Tokens are sent as: Authorization: Bearer <token>
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1]; // "Bearer" then the token

  if (!token) {
    return res.status(401).json({ error: "Malformed authorization header" });
  }

  try {
    // jwt.verify checks the signature AND expiry using our secret key.
    // If someone tampered with the token or it's expired, this throws.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // We attach the decoded payload (which contains userId) to req
    // so every route handler after this can access req.user.userId
    req.user = decoded;

    next(); // move on to the actual route handler
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = authMiddleware;
