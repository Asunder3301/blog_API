import { body, validationResult, matchedData } from "express-validator";

const emptyErr = "is required.";
const alphaErr = "must only contain letters.";
const lengthErr = "can not be longer than.";

const validateUpload = [
    body("content").trim()
        .notEmpty().withMessage(`Message ${emptyErr}`)
        .isLength({ max: 255 }).withMessage(`Message ${lengthErr} 255 characters`)
]

const validateUpdate = [
    body("content").trim()
        .notEmpty().withMessage(`Message ${emptyErr}`)
        .isLength({ max: 255 }).withMessage(`Message ${lengthErr} 255 characters`)
]

const commentPost = [
    validateUpload,
    async (req, res, next) => {
        try {
            const user = req.user ? req.user : null;
            if (!user) return res.status(403).json({ errors: ["Must be logged in."] });

            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { postId } = req.params;
            if (!postId) return res.status(400).json({ errors: ["Invalid request."] });

            const { content } = matchedData(req);

            const response = await req.context.repos.comment.insertComment(content, user.id, parseInt(postId));
            if (response.code) return res.status(500).json({ errors: [`Database Error: ${response.code}`] });

            return res.status(201).end();
        } catch (err) {
            return next(err);
        }
    }
]

const updateComment = [
    validateUpdate,
    async (req, res, next) => {
        try {
            const user = req.user ? req.user : null;
            if (!user) return res.status(403).json({ errors: ["Must be logged in."] });

            const errors = validationResult(req);
            if (!errors.isEmpty) {
                res.status(400).json({ errors: errors.array() });
            }

            const { commentId } = req.params;
            if (!commentId) return res.status(400).json({ errors: ["Invalid request."] });

            const { content } = matchedData(req);

            const response = await req.context.repos.comment.updateCommentById(content, parseInt(commentId));
            if (response.code) return res.status(500).json({ errors: [`Database Error: ${response.code}`] });

            return res.status(201).end();

        } catch (err) {
            return next(err);
        }
    }
]

const deleteComment = async (req, res, next) => {
    try {
        const user = req.user ? req.user : null;
        if (!user || user.author === false) return res.status(403).json({ errors: ["Must be an author."] });

        const { commentId } = req.params;
        if (!commentId) return res.status(400).json({ errors: ["Invalid request."] });

        const response = await req.context.repos.comment.deleteCommentById(parseInt(commentId));
        if (response.code) return res.status(500).json({ errors: [`Database Error: ${response.code}`] });

        return res.status(200).end();
    } catch (err) {
        next(err);
    }
}

export default {
    commentPost,
    updateComment,
    deleteComment
}