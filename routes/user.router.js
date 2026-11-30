import express from "express";
import passport from "passport";
import controller from "../controllers/index.js";

const router = express.Router();

// GET
router.get("/", passport.authenticate("jwt", { session: false }), controller.user.userGet);

// Error Handling
router.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ error: err.message ? err.message : "Server Error: Try again later." });
});

export default router;