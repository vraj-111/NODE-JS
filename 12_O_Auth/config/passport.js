import dotenv from "dotenv";
import passport from "passport";
import googlePassport from "passport-google-oauth20";
import UserModel from "../model/userModel.js";

dotenv.config({ path: "./.env" });

passport.use(
  new googlePassport.Strategy(
    {
      clientID: process.env.G_CLIENT_ID,
      clientSecret: process.env.G_CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const existingUser = await UserModel.findOne({ googleId: profile.id });
        if (existingUser) {
          return done(null, existingUser);
        }

        const user = await UserModel.create({
          googleId: profile.id,
          name: profile.displayName,
          email: profile.emails?.[0]?.value,
        });
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await UserModel.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

export default passport;
