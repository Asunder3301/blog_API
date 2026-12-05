import { prisma } from "../lib/prisma.js";

async function insertComment(content, authorId, postId) {
    return await prisma.comment.create({
        data: {
            content,
            author: { connect: { id: authorId } },
            post: { connect: { id: postId } }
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

async function deleteCommentById(commentId) {
    return await prisma.comment.delete({
        where: { id: { equals: commentId } }
    });
}

export default {
    insertComment,
    updateCommentById,
    deleteCommentById
}