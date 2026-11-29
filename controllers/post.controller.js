const allPostsGet = async (req, res, next) => {
    const { posts } = await req.context.repos.post.getAllPost();
    if (!posts) return res.status(500).json({ errors: ["Data not found."] });

    return res.status(200).json({ posts });
}