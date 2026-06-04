import { prisma } from "../lib/prisma";

export async function getAllMatches(req: any, res: any) {
    const matches = await prisma.match.findMany({
        include: {
            homeTeam: true, 
            awayTeam: true,
            location: true,
            group: true,
        },
    });
    res.json(matches);
}