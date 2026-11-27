import { prisma } from "../lib/prisma.js";

async function insertUser(username, password) {
    return await prisma.user.create({
        data: { username, password }
    })
}