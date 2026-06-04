import type { Group } from "./Group";
import type { Team } from "./Team";

export interface Match {
  id: number;
  homeTeam: Team;
  awayTeam: Team;
  homeTeamScore: number | null;
  awayTeamScore: number | null;
  date: string; // ISO format
  round: Round;
  location: Location;
  group?: Group;
}

export enum Round {
  GroupStage,
  RoundOf32,
  RoundOf16,
  QuarterFinals,
  SemiFinals,
  ThirdPlace,
  Final,
}

export interface Location {
  id: number;
  name: string;
  city: string;
  country: HostNation;
}

enum HostNation {
  USA,
  Canada,
  Mexico,
}