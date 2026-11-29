import passport from "passport";
import bcrypt from "bcryptjs";
import { body, validationResult, matchedData } from "express-validator";

const emptyErr = "is required";
const alphaErr = "must only contain letters.";
const alphanumErr = "must only contain letters and numbers. Special characters are not allowed.";
const lengthErr = "must be between 8 to 25 characters long.";
const numErr = "must contain a number.";
const uppercaseErr = "must contain an uppercase letter";
const specialErr = "must contain at least one special character";

const validateLogin = [
    body("username").trim()
        .notEmpty().withMessage(`Username ${emptyErr}`),
    body("password").trim()
        .notEmpty().withMessage(`Password ${emptyErr}`)
];

const loginPost = [
    validateLogin,
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
    passport.authenticate("local", {
        session: false,
        successRedirect: "/",
        failureRedirect: "/api/login"

    }, (err, user) => {
        if (err || !user) return res.status(401).json({ errors: "User not found" });
        const jwtToken = jwt.sign({ sub: user.id });
        res.json({ jwtToken });
    })
]