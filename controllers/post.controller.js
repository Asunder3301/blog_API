import { body, validationResult, matchedData } from "express-validator";

const emptyErr = "is required.";
const alphaErr = "must only contain letters.";
const lengthErr = "can not be longer than.";

const validateUpload = [
    body("title").trim()
        .notEmpty().withMessage(`Title ${emptyErr}`)
        .isAlpha("en-US", { ignore: " " }).withMessage(`Title ${alphaErr}`)
        .isLength({ max: 25 }).withMessage(`Title ${lengthErr} 25 characters`),
    body("content").trim()
        .notEmpty().withMessage(`Message ${emptyErr}`)
        .isLength({ max: 255 }).withMessage(`Message ${lengthErr} 255 characters`)
];

const validateUpdate = [
    body("title").trim()
        .notEmpty().withMessage(`Title ${emptyErr}`)
        .isAlpha("en-US", { ignore: " " }).withMessage(`Title ${alphaErr}`)
        .isLength({ max: 25 }).withMessage(`Title ${lengthErr} 25 characters`),
    body("content").trim()
        .notEmpty().withMessage(`Message ${emptyErr}`)
        .isLength({ max: 255 }).withMessage(`Message ${lengthErr} 255 characters`)
]

const allPostsGet = async (req, res, next) => {
    const posts = await req.context.repos.post.getAllPost();

    if (!posts) return res.status(500).json({ errors: ["Data not found."] });

    if (Array.isArray(posts) && posts.length === 0) return res.status(200).json({ posts: [], message: "No posts available at this time" });

    return res.status(200).json({ posts });
}

const postGet = async (req, res, next) => {
    const { postId } = req.params;
    if (!postId) return res.status(400).json({ errors: ["Invalid request."] });

    const post = await req.context.repos.post.getPostById(parseInt(postId));
    if (!post) return res.status(500).json({ errors: ["Data not found."] });

    return res.status(200).json({ post });
}

const uploadPost = [
    validateUpload,
    async (req, res, next) => {
        try {
            const user = req.user ? req.user : null;
            if (!user || user.author === false) return res.status(403).json({ errors: ["Must be an author."] });

            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { title, content } = matchedData(req);
            const response = await req.context.repos.post.insertPost(title, content, user.id);
            if (response.code) return res.status(500).json({ errors: [`Database Error: ${response.code}`] });

            return res.status(201).end();
        } catch (err) {
            return next(err);
        }
    }
]

const updatePost = [
    validateUpdate,
    async (req, res, next) => {
        try {
            const user = req.user ? req.user : null;
            if (!user || user.author === false) return res.status(403).json({ errors: ["Must be an author."] });
            
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const { postId } = req.params;
            if (!postId) return res.status(400).json({ errors: ["Invalid request."] });

            const { title, content } = matchedData(req);
            const response = await req.context.repos.post.updatePostById(title, content, parseInt(postId));

            if (response.code) return res.status(500).json({ errors: [`Database Error: ${response.code}`] });

            return res.status(201).end();
        } catch (err) {
            return next(err);
        }
    }
]
const deletePost = async (req, res, next) => {
    try {
        const user = req.user ? req.user : null;
        if (!user || user.author === false) return res.status(403).json({ errors: ["Must be an author."] });

        const { postId } = req.params;
        if (!postId) return res.status(400).json({ errors: ["Invalid request."] });

        const response = await req.context.repos.post.deletePostById(parseInt(postId));
        if (response.code) return res.status(500).json({ errors: [`Database Error: ${response.code}`] });

        return res.status(200).end();
    } catch (err) {
        return next(err);
    }
} 

export default {
    allPostsGet,
    postGet,
    uploadPost,
    updatePost,
    deletePost
}