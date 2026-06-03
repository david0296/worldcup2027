import { prisma } from "../lib/prisma";


export async function getAllMatches() {
    const matches = await prisma.match.findMany({
        include: {
            homeTeam: true, 
            awayTeam: true,
            location: true,
        },
    });
    return matches; 
}