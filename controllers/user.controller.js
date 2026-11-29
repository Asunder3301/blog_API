const userGet = ((req, res, next) => {
    const user = req.user ? req.user[0] : null
    if (!user) return res.status(403).json({ errors: ["Must be logged in to view this page."] });

    return res.status(200).json({ user });
})

export default {
    userGet
}