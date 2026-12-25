import passport from "passport";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { body, validationResult, matchedData } from "express-validator";

const emptyErr = "is required";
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

const validateSignup = [
    body("username").trim()
        .notEmpty().withMessage(`Username ${emptyErr}`)
        .isAlphanumeric().withMessage(`Username ${alphanumErr}`)
        .isLength({ min: 8, max: 25 }).withMessage(`Username ${lengthErr}`),
    body("password").trim()
        .notEmpty().withMessage(`Password ${emptyErr}`)
        .matches(/\d/).withMessage(`Password ${numErr}`)
        .matches(/[A-Z]/).withMessage(`Password ${uppercaseErr}`)
        .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage(`Password ${specialErr}`),
    body("confirm").trim()
        .notEmpty().withMessage(`Password confirmation ${emptyErr}`)
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("Password confirmation does not match password");
            }

            return true;
        })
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
    (req, res, next) => {
        passport.authenticate("local", { session: false }, (err, user, info) => {
            if (err) return next(err);
            if (!user) return res.status(401).json({ errors: ["User not found."] });

            const jwtToken = jwt.sign({ 
                sub: user.id,
                exp: (Math.floor(Date.now() / 1000) + (60 * 60)) * 24,
                username: user.username,
                author: user.author
            }, process.env["JWT_SECRET"]);
            return res.json({ accessToken: jwtToken, tokenType: "Bearer" });
        })(req, res, next);
    }
]

const signupPost = [
    validateSignup,
    async (req, res, next) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { username, password } = matchedData(req);
            const hashedPassword = await bcrypt.hash(password, 10);

            const response = await req.context.repos.user.insertUser(username, hashedPassword);

            if (response.code === "P2002") return res.status(400).json({ errors: ["Username already exist."] });
            return res.status(201).end();
        } catch (err) {
            return next(err);
        }
    }
]

export default {
    loginPost,
    signupPost
}