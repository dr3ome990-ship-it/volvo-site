import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as DiscordStrategy } from "passport-discord";
import User from "../models/User.js";

// Serialize user ID into session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// === Google Strategy ===
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const providerId = profile.id;
        const email = profile.emails?.[0]?.value || "";
        const name = profile.displayName;
        const avatar = profile.photos?.[0]?.value || "";

        let user = await User.findOne({ providerId, provider: "google" });

        if (!user) {
          user = await User.create({
            providerId,
            provider: "google",
            name,
            email,
            avatar,
            points: 0,
          });
        } else {
          // Update profile info on each login
          user.name = name;
          user.email = email;
          user.avatar = avatar;
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// === Discord Strategy ===
passport.use(
  new DiscordStrategy(
    {
      clientID: process.env.DISCORD_CLIENT_ID,
      clientSecret: process.env.DISCORD_CLIENT_SECRET,
      callbackURL: "/api/auth/discord/callback",
      scope: ["identify", "email"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const providerId = profile.id;
        const email = profile.email || "";
        const name = profile.global_name || profile.username;
        const avatar = profile.avatar
          ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
          : "";

        let user = await User.findOne({ providerId, provider: "discord" });

        if (!user) {
          user = await User.create({
            providerId,
            provider: "discord",
            name,
            email,
            avatar,
            points: 0,
          });
        } else {
          user.name = name;
          user.email = email;
          user.avatar = avatar;
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

export default passport;