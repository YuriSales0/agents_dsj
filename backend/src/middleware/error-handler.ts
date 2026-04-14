import type { FastifyInstance, FastifyError, FastifyRequest, FastifyReply } from 'fastify';

export function registerErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler((error: FastifyError, req: FastifyRequest, reply: FastifyReply) => {
    req.log.error({ err: error }, 'request failed');
    const status = error.statusCode ?? 500;
    reply.status(status).send({
      error: error.name || 'InternalServerError',
      message: error.message,
      ...(error.validation ? { details: error.validation } : {}),
    });
  });
}
