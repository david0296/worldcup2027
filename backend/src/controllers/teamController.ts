import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';

// Read all teams
export const getTeams = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teams = await prisma.team.findMany();
    res.json(teams);
  } catch (error) {
    next(error);
  }
};

// Read single team
export const getTeamById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const team = await prisma.team.findUnique({
      where: {
        id: parseInt(req.params.id as string, 10),
      },
      include: {
        matchesAsHomeTeam: {
          include: {
            homeTeam: true,
            awayTeam: true,
            location: true,
            group: true,
          },
        },
        matchesAsAwayTeam: {
          include: {
            homeTeam: true,
            awayTeam: true,
            location: true,
            group: true,
          },
        },
        group: true,
      },
    });
    console.log(team);
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    res.json(team);
  } catch (error) {
    next(error);
  }
};