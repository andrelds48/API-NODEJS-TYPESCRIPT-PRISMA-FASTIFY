import type { FastifyReply, FastifyRequest } from "fastify";

// @ts-ignore
export async function authMiddleware(req: FastifyRequest, reply: FastifyReply) {
  const apiEmail = req.headers["email"];

  if (!apiEmail) {
    reply.status(401).send({ message: "Email is required" });
    // return false;
  }
}
