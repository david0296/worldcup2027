import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../prisma/generated/client";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? ':memory:' });
const prisma = new PrismaClient({ adapter });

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