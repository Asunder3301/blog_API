const allPostsGet = async (req, res, next) => {
    const { posts } = await req.context.repos.post.getAllPost();
    if (!posts) return res.status(500).json({ errors: ["Data not found."] });

    return es.status(200).json({ posts });
}

const postGet = async (req, res, next) => {
    const { postId } = req.params;
    if (!postid) return res.status(400).json({ errors: ["Invalid request."] });

    const { post } = await req.context.repos.post.getPostByid(postId);
    if (!post) return res.status(500).json({ errors: ["Data not found."] });

    return res.status(200).json({ post });
}