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

async function getAllPost(authorId) {
    return await prisma.post.findMany({
        where: { authorId: { equals: authorId } },
        select: {
            title: true,
            date: true
        }
    });;
}

export default {
    insertPost,
    getAllPost
}