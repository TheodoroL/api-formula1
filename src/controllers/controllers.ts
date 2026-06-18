import type { FastifyRequest, FastifyReply } from "fastify";
import {
  getAllDrivers,
  getAllTeams,
  getTeamById,
  getDriverById,
} from "../services/serivce.js";

export function getAllTeamsController(req: FastifyRequest, res: FastifyReply) {
  const teamsresult = getAllTeams.all();
  return res.send(teamsresult);
}

export function getByIdTeamController(
  req: FastifyRequest<{ Params: { id: string } }>,
  res: FastifyReply,
) {
  const { id } = req.params;
  const teamresult = getTeamById.get(Number(id));
  if (!teamresult) return res.status(404).send({ message: "Team not found" });

  return res.send(teamresult);
}

export function getAllDriversController(
  req: FastifyRequest,
  res: FastifyReply,
) {
  const driversresult = getAllDrivers.all();
  return res.send(driversresult);
}

export function getByIdDriverController(
  req: FastifyRequest<{ Params: { id: string } }>,
  res: FastifyReply,
) {
  const { id } = req.params;
  const driverresult = getDriverById.get(Number(id));

  if (!driverresult)
    return res.status(404).send({ message: "Driver not found" });

  return res.send(driverresult);
}
