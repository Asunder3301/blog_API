import express from "express";
import passport from "passport";
import controller from "../controllers/index.js";

const router = express.Router();

// GET
router.get("/", controller.post.allPostsGet);
router.get("/:postId", controller.post.postGet);

// POST
router.post("/", passport.authenticate("jwt", { session: false }), controller.post.uploadPost);

// PUT
router.put("/:postId", passport.authenticate("jwt", { session: false }), controller.post.updatePost);

// DELETE
router.delete("/:postId", passport.authenticate("jwt", { session: false }), controller.post.deletePost);

// Error Handling
router.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({ error: err.message ? err.message : "Server Error: Try again later." });
});

export default router;