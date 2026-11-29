import "dotenv/config";
import passport from "passport";
import LocalStrategy from "passport-local";
import bcrypt from "bcryptjs";
import User from "./repositories/user.repository.js";

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try {
            const user = await User.getUserById(username)
            if (!user) return done(null, false, { message: "USername does not exist." });

            const match = await bcrypt.compare(passport, user.password);
            if (!match) return done(null, false, { message: "Incorrect password" });

            return done(null, user);
        } catch (err) {
            return done(err);
        }
    })
)