import { db } from "../database/db.js";

export const teamsInsert = db.prepare(
  "INSERT INTO teams (name, base) VALUES (?, ?)",
);
export const getAllTeams = db.prepare("SELECT * FROM teams");
export const getTeamById = db.prepare("SELECT * FROM teams WHERE id = ?");

export const driversInsert = db.prepare(
  "INSERT INTO drivers (name, team_id) VALUES (?, ?)",
);

export const getAllDrivers = db.prepare("SELECT * FROM drivers");
export const getDriverById = db.prepare("SELECT * FROM drivers WHERE id = ?");
