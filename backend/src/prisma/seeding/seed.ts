import "dotenv/config";
import { PrismaClient, Round } from "../generated/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import * as data from "./worldcup.json";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? ':memory:' });
const prisma = new PrismaClient({ adapter });

const { teams, groups, locations, matches } = data.world_cup_2026;
async function main() {

    for (const team of teams) {
        await prisma.team.upsert({
            where: { id: team.id },
            update: {},
            create: {
                id: team.id,
                name: team.name,
                iso: team.iso,
                isoLong: team.isoLong
            },
        });
    }

    for (const group of groups) {
        const createdGroup = await prisma.group.upsert({
            where: { name: group.group_name },
            update: {},
            create: {
                name: group.group_name,
            },
        });

        for (const position of group.positions) {
            await prisma.team.update({
                where: { id: position.teamId },
                data: { groupId: createdGroup.id },
            });

            await prisma.groupStanding.upsert({
                where: { teamId: position.teamId },
                update: {},
                create: {
                    teamId: position.teamId,
                    groupId: createdGroup.id,
                    rank: 1,
                },
            });
        }
    }

    for (const location of locations) {
        await prisma.location.upsert({
            where: { id: location.id },
            update: {
                name: location.name,
                city: location.city,
                country: location.country as any,
            },
            create: {
                id: location.id,
                name: location.name,
                city: location.city,
                country: location.country as any,
            },
        });
    }

    for (const match of matches) {
        const homeTeam = await prisma.team.findUnique({ where: { id: match.homeTeamId } });
        const awayTeam = await prisma.team.findUnique({ where: { id: match.awayTeamId } });
        const matchGroupId =
            match.round === 'GroupStage' && homeTeam?.groupId && homeTeam.groupId === awayTeam?.groupId
                ? homeTeam.groupId
                : null;

        await prisma.match.upsert({
            where: { id: match.id },
            update: {
                homeTeamId: match.homeTeamId,
                awayTeamId: match.awayTeamId,
                date: new Date(match.date),
                locationId: match.locationId,
                round: match.round as Round,
                groupId: matchGroupId,
            },
            create: {
                id: match.id,
                homeTeamId: match.homeTeamId,
                awayTeamId: match.awayTeamId,
                date: new Date(match.date),
                locationId: match.locationId,
                round: match.round as Round,
                groupId: matchGroupId,
            },
        });
    }
}
main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });