import { prisma } from "../lib/prisma.js";

async function insertComment(content, authorId, postId) {
    return await prisma.comment.create({
        data: {
            content,
            author: { connect: authorId },
            postL: { connect: postId }
        }
    });
}

async function updateCommentById(content, commentId) {
    return await prisma.comment.update({
        where: { id: commentId },
        data: {
            content: content
        }
    });
}

export default {
    insertComment,
    updateCommentById
}