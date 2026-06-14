import type { Team } from "./Team";

export interface GroupStanding {
    id: number;
    groupId: number;
    team: Team;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalsFor: number;
    goalsAgainst: number;
    points: number;
}