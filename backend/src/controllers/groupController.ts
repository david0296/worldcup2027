import { prisma } from "../lib/prisma";

export async function getAllGroups(req: any, res: any) {
    const groups = await prisma.group.findMany({
        include: {
            teams: true
        }
    });
    res.json(groups);
}

export async function getGroupById(req: any, res: any) {
    const group = await prisma.group.findUnique({
        where: {
            id: parseInt(req.params.id as string, 10)
        },
        include: {
            teams: true,
            matches: {
                include: {
                    homeTeam: true,
                    awayTeam: true,
                    location: true,
                }
            }
        }
    });
    res.json(group);
}