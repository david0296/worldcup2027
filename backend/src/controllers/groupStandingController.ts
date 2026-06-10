import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';

// Read all group standings
export const getAllGroupStandings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const groupStandings = await prisma.groupStanding.findMany();
    res.json(groupStandings);
  } catch (error) {
    next(error);
  }
};

// Read single group standing
export const getGroupStandingById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const team = await prisma.groupStanding.findUnique({
      where: {
        id: parseInt(req.params.id as string, 10),
      },
      include: {
        group: true,
        team: true,
      },
    });
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    res.json(team);
  } catch (error) {
    next(error);
  }
};

// Reads all GroupStandings for a specific group
export const getGroupStandingByGroup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const team = await prisma.groupStanding.findFirst({
      where: {
        groupId: parseInt(req.params.groupId as string, 10),
      },
      include: {
        team: true,
      },
    });
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    res.json(team);
  } catch (error) {
    next(error);
  }
};