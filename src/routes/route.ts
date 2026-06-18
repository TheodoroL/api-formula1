import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import {
  getAllDriversController,
  getAllTeamsController,
  getByIdDriverController,
  getByIdTeamController,
} from "../controllers/controllers.js";

export async function Routes(app: FastifyInstance) {
  app.get("/message", (request: FastifyRequest, reply: FastifyReply) => {
    reply.send({ message: "Hello, World!" });
  });

  app.get("/teams", getAllTeamsController);
  app.get("/teams/:id", getByIdTeamController);
  app.get("/drivers", getAllDriversController);
  app.get("/drivers/:id", getByIdDriverController);
}
