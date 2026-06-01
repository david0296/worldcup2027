import "dotenv/config";
import { PrismaClient } from "../../generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import * as data from "./worldcup.json";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? ':memory:' });
const prisma = new PrismaClient({ adapter });

const { teams, groups } = data.world_cup_2026;
async function main() {

    for (const team of teams) {
        const createdTeam = await prisma.team.upsert({
            where: { name: team.name },
            update: {},
            create: {
                name: team.name,
                iso: team.iso,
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
            const team = await prisma.team.update({
                where: { id: position.teamId },
                data: {groupId: createdGroup.id},
            });
            const groupStanding = await prisma.groupStanding.upsert({
                where: { teamId: position.teamId },
                update: {},
                create: {
                    teamId: position.teamId,
                    groupId: createdGroup.id,
                },
            });
        }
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