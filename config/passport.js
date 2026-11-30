import "dotenv/config";
import passport from "passport";
import LocalStrategy from "passport-local";
import passportJWT from "passport-jwt";
import bcrypt from "bcryptjs";
import User from "../repositories/user.repository.js";

const JwtStrategy = passportJWT.Strategy;
const ExtractJwt = passportJWT.ExtractJwt;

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

passport.use(
    new JwtStrategy({
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: process.env["JWT_SECRET"]
    }, function(jwtToken, done) {
        User.getUserById(jwtToken.sub), function(err, user) {
            if (err) return done(err, false);
            if (user) return done(null, user);
            return done(null, false);
        }
    })
)