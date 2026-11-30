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

const validateSignup = [
    body("fname").trim()
        .notEmpty().withMessage(`First name ${emptyErr}`)
        .isAlpha().withMessage(`First name ${alphaErr}`),
    body("lname").trim()
        .notEmpty().withMessage(`First name ${emptyErr}`)
        .isAlpha().withMessage(`First name ${alphaErr}`),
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

const signupPost = [
    validateSignup,
    async (req, res, next) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array });
            }

            const { fname, lname, username, password } = matchedData(req);
            const hashedPassword = await bcrypt.hash(password, 10);

            const response = await req.context.repos.user.insertUser(fname, lname, username, password);

            if (response.code === "P2002") return res.status(400).json({ errors: ["Username already exist."] });
            res.redirect("/");
        } catch (err) {
            return next(err);
        }
    }
]

export default {
    loginPost,
    signupPost
}