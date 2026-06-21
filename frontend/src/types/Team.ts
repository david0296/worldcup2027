import type { Group } from "./Group";
import type { Match } from "./Match";

export interface Team {
  id: number;
  name: string;
  iso: string;
  isoLong: string;
  group?: Group;
  matchesAsHomeTeam?: Match[];
  matchesAsAwayTeam?: Match[];
}