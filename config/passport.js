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
            const user = await User.getUserByUsername(username)
            if (!user) return done(null, false, { message: "Username does not exist." });

            const match = await bcrypt.compare(password, user.password);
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
    },
    async function (jwtToken, done) {
        try {
            const user = await User.getUserById(jwtToken.sub);
            if (user) return done(null, user);
            
            return done(null, false);
        } catch (err) {
            return done(err, false);
        }
    }
));