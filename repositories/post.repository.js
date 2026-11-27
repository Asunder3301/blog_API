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

async function getPostById(postId) {
    return await prisma.post.findFirst({
        where: { id: { equals: postId } },
        include: { comments: true }
    })
}

async function updatePostById(title, content, postId) {
    return await prisma.post.update({
        where: { id: postId },
        data: {
            title: title,
            content: content
        }
    });
}

export default {
    insertPost,
    getAllPost,
    getPostById,
    updatePostById
}