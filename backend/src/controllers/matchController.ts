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
    const id = parseInt(req.params.id);
    const scoreHome = Number(req.body.scoreHome);
    const scoreAway = Number(req.body.scoreAway);
    if (Number.isNaN(scoreHome) || Number.isNaN(scoreAway)) {
        return res.status(400).json({ error: 'Invalid scores: must be numbers' });
    }

    try {
        const match = await prisma.match.findUnique({
            where: { id },
        });

        const updatedMatch = await prisma.match.update({
            where: { id },
            data: {
                scoreHome,
                scoreAway,
            }
        });

        if (updatedMatch?.round === "GroupStage") {
            const homeTeamStanding = await prisma.groupStanding.findUnique({
                where: { teamId: updatedMatch.homeTeamId },
            });

            const awayTeamStanding = await prisma.groupStanding.findUnique({
                where: { teamId: updatedMatch.awayTeamId },
            });

            if (match?.isPlayed) {
                // Remove overwritten result from groupStanding
                await prisma.groupStanding.update({
                    where: { teamId: updatedMatch.homeTeamId },
                    data: {
                        points: scoreHome > scoreAway
                            ? (homeTeamStanding?.points || 0) - 3
                            : scoreHome === scoreAway
                                ? (homeTeamStanding?.points || 0) - 1
                                : (homeTeamStanding?.points || 0),
                        goalsFor: (homeTeamStanding?.goalsFor || 0) - scoreHome,
                        goalsAgainst: (homeTeamStanding?.goalsAgainst || 0) - scoreHome,
                        won: scoreHome > scoreAway ? homeTeamStanding?.won || 0 - 1 : homeTeamStanding?.won,
                        drawn: scoreHome === scoreAway ? homeTeamStanding?.drawn || 0 - 1 : homeTeamStanding?.drawn,
                        lost: scoreHome < scoreAway ? homeTeamStanding?.lost || 0 - 1 : homeTeamStanding?.lost,
                        played: homeTeamStanding?.played || 0 - 1
                    },
                });
                await prisma.groupStanding.update({
                    where: { teamId: updatedMatch.awayTeamId },
                    data: {
                        points: scoreAway > scoreHome
                            ? (awayTeamStanding?.points || 0) - 3
                            : scoreHome === scoreAway
                                ? (awayTeamStanding?.points || 0) - 1
                                : (awayTeamStanding?.points || 0),
                        goalsFor: (awayTeamStanding?.goalsFor || 0) - scoreAway,
                        goalsAgainst: (awayTeamStanding?.goalsAgainst || 0) - scoreAway,
                        won: scoreHome < scoreAway ? awayTeamStanding?.won || 0 - 1 : awayTeamStanding?.won,
                        drawn: scoreHome === scoreAway ? awayTeamStanding?.drawn || 0 - 1 : awayTeamStanding?.drawn,
                        lost: scoreHome > scoreAway ? awayTeamStanding?.lost || 0 - 1 : awayTeamStanding?.lost,
                        played: awayTeamStanding?.played || 0 - 1
                    },
                });

            }
            // Update groupStanding by new result
            await prisma.groupStanding.update({
                where: { teamId: updatedMatch.homeTeamId },
                data: {
                    points: scoreHome > scoreAway
                        ? (homeTeamStanding?.points || 0) + 3
                        : scoreHome === scoreAway
                            ? (homeTeamStanding?.points || 0) + 1
                            : (homeTeamStanding?.points || 0),
                    goalsFor: scoreHome + (homeTeamStanding?.goalsFor || 0),
                    goalsAgainst: scoreAway + (homeTeamStanding?.goalsAgainst || 0),
                    won: scoreHome > scoreAway ? homeTeamStanding?.won || 0 + 1 : homeTeamStanding?.won,
                    drawn: scoreHome === scoreAway ? homeTeamStanding?.drawn || 0 + 1 : homeTeamStanding?.drawn,
                    lost: scoreHome < scoreAway ? homeTeamStanding?.lost || 0 + 1 : homeTeamStanding?.lost,
                    played: homeTeamStanding?.played || 0 + 1
                },
            });
            await prisma.groupStanding.update({
                where: { teamId: updatedMatch.awayTeamId },
                data: {
                    points: scoreAway > scoreHome
                        ? (awayTeamStanding?.points || 0) + 3
                        : scoreHome === scoreAway
                            ? (awayTeamStanding?.points || 0) + 1
                            : (awayTeamStanding?.points || 0),
                    goalsFor: scoreAway + (awayTeamStanding?.goalsFor || 0),
                    goalsAgainst: scoreHome + (awayTeamStanding?.goalsAgainst || 0),
                    won: scoreHome < scoreAway ? awayTeamStanding?.won || 0 + 1 : awayTeamStanding?.won,
                    drawn: scoreHome === scoreAway ? awayTeamStanding?.drawn || 0 + 1 : awayTeamStanding?.drawn,
                    lost: scoreHome > scoreAway ? awayTeamStanding?.lost || 0 + 1 : awayTeamStanding?.lost,
                    played: awayTeamStanding?.played || 0 + 1
                },
            });
        }

        res.json(updatedMatch);
        return;
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Failed to update match or standings' });
        return;
    }
}