import { prisma } from "../lib/prisma.js";

async function insertPost(title, content, authorId) {
    return await prisma.post.create({
        data: {
            title,
            content,
            author: { connect: authorId }
        }
    });
}

export default {
    insertPost
}