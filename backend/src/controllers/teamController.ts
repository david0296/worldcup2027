import { Request, Response, NextFunction } from 'express';
import { teams, Team } from '../models/team';

// Create a team
export const createTeam = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;
    const newTeam: Team = { id: Date.now(), name, iso: 'de' };
    teams.push(newTeam);
    res.status(201).json(newTeam);
  } catch (error) {
    next(error);
  }
};

// Read all teams
export const getTeams = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.json(teams);
  } catch (error) {
    next(error);
  }
};

// Read single team
export const getTeamById = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const team = teams.find((i) => i.id === id);
    if (!team) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    res.json(team);
  } catch (error) {
    next(error);
  }
};

// Update a team
export const updateTeam = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id =  parseInt(req.params.id as string, 10);
    const { name } = req.body;
    const teamIndex = teams.findIndex((i) => i.id === id);
    if (teamIndex === -1) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    teams[teamIndex].name = name;
    res.json(teams[teamIndex]);
  } catch (error) {
    next(error);
  }
};

// Delete a team
export const deleteTeam = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const teamIndex = teams.findIndex((i) => i.id === id);
    if (teamIndex === -1) {
      res.status(404).json({ message: 'Team not found' });
      return;
    }
    const deletedTeam = teams.splice(teamIndex, 1)[0];
    res.json(deletedTeam);
  } catch (error) {
    next(error);
  }
};