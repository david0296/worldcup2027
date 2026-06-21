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

export async function updateMatchById(req: any, res: any) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid match id" });
    }
    const scoreHome = Number(req.body.scoreHome);
    const scoreAway = Number(req.body.scoreAway);
    if (
        !Number.isInteger(scoreHome) ||
        !Number.isInteger(scoreAway) ||
        scoreHome < 0 ||
        scoreAway < 0
    ) {
        return res.status(400).json({ error: "Scores must be non-negative integers" });
    }

    try {

        const updatedMatch = await prisma.$transaction(async (tx) => {

            const match = await tx.match.findUnique({
                where: { id },
            });

            if (!match) {
                return res.status(404).json({ error: "Match not found" });
            }

            if (match?.isPlayed && match?.round === "GroupStage") {
                if (match.scoreAway === null || match.scoreHome === null) {
                    return res.status(500).json({ error: "Played Match has no valid scores" })
                }
                // Remove overwritten result from groupStanding
                await tx.groupStanding.update({
                    where: { teamId: match.homeTeamId },
                    data: toDecrementData(getStandingDelta(match.scoreHome, match.scoreAway))
                });
                await tx.groupStanding.update({
                    where: { teamId: match.awayTeamId },
                    data: toDecrementData(getStandingDelta(match.scoreAway, match.scoreHome))
                });

            }

            const updatedMatch = await tx.match.update({
                where: { id },
                data: {
                    scoreHome,
                    scoreAway,
                    isPlayed: true
                }
            });
            
            if (updatedMatch.round === "GroupStage") {
                // Update groupStanding by new result
                await tx.groupStanding.update({
                    where: { teamId: updatedMatch.homeTeamId },
                    data: toIncrementData(getStandingDelta(scoreHome, scoreAway)),
                });
                await tx.groupStanding.update({
                    where: { teamId: updatedMatch.awayTeamId },
                    data: toIncrementData(getStandingDelta(scoreAway, scoreHome)),
                });
            }

            return updatedMatch;
        })

        res.json(updatedMatch);
        return;
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Failed to update match or standings' });
        return;
    }
}

function getStandingDelta(scoreFor: number, scoreAgainst: number) {
    return {
        played: 1,
        won: scoreFor > scoreAgainst ? 1 : 0,
        drawn: scoreFor === scoreAgainst ? 1 : 0,
        lost: scoreFor < scoreAgainst ? 1 : 0,
        points: scoreFor > scoreAgainst ? 3 : scoreFor === scoreAgainst ? 1 : 0,
        goalsFor: scoreFor,
        goalsAgainst: scoreAgainst,
    };
}

function toIncrementData(delta: ReturnType<typeof getStandingDelta>) {
    return {
        played: { increment: delta.played },
        won: { increment: delta.won },
        drawn: { increment: delta.drawn },
        lost: { increment: delta.lost },
        points: { increment: delta.points },
        goalsFor: { increment: delta.goalsFor },
        goalsAgainst: { increment: delta.goalsAgainst },
    };
}

function toDecrementData(delta: ReturnType<typeof getStandingDelta>) {
    return {
        played: { decrement: delta.played },
        won: { decrement: delta.won },
        drawn: { decrement: delta.drawn },
        lost: { decrement: delta.lost },
        points: { decrement: delta.points },
        goalsFor: { decrement: delta.goalsFor },
        goalsAgainst: { decrement: delta.goalsAgainst },
    };
}