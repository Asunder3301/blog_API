import { prisma } from "../lib/prisma.js";

async function insertUser(username, password) {
    return await prisma.user.create({
        data: { username, password }
    })
}

async function getUserByUsername(username) {
    return await prisma.user.findFirst({
        where: { username: { equals: username } }
    })
}