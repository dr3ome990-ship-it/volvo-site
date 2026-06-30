import { Router } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";

const router = Router();

// ============ Google Auth ============

// GET /api/auth/google - Initiate Google OAuth
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// GET /api/auth/google/callback - Google OAuth callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=oauth_failed`,
  }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id, provider: req.user.provider },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
  }
);

// ============ Discord Auth ============

// GET /api/auth/discord - Initiate Discord OAuth
router.get(
  "/discord",
  passport.authenticate("discord")
);

// GET /api/auth/discord/callback - Discord OAuth callback
router.get(
  "/discord/callback",
  passport.authenticate("discord", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=oauth_failed`,
  }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id, provider: req.user.provider },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
  }
);

// ============ Session Verification ============

// GET /api/auth/me - Verify JWT and return user data
router.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { default: User } = await import("../models/User.js");
    const user = await User.findById(decoded.id).select("-__v");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ user });
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ error: "Invalid token" });
    }
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/auth/logout - (client-side handles token removal)
router.get("/logout", (req, res) => {
  res.json({ message: "Logout successful. Clear the token on the client side." });
});

export default router;