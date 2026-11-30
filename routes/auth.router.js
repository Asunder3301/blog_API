import express from "express";
import controller from "../controllers/index.js";

const router = express.Router();

// POST
router.post("/signup", controller.auth.signupPost);
router.post("/login", controller.auth.loginPost);

// Error Handling
router.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ error: err.message ? err.message : "Server Error: Try again later." });
});

export default router;