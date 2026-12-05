import express from "express";
import passport from "passport";
import controllers from "../controllers/index.js";

const router = express.Router();

// POST
router.post("/:postId", passport.authenticate("jwt", { session: false }), controllers.comment.commentPost);

// PUT
router.put("/:commentId", passport.authenticate("jwt", { session: false }), controllers.comment.updateComment);

// DELETE
router.delete("/:commentId", passport.authenticate("jwt", { session: false }), controllers.comment.deleteComment);

// Error Handling
router.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ error: err.message ? err.message : "Server Error: Try again later." });
});

export default router;