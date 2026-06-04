import { prisma } from "../lib/prisma";

export async function getAllGroups(req: any, res: any) {
    const groups = await prisma.group.findMany({
        include: {
            teams: true
        }
    });
    res.json(groups);
}