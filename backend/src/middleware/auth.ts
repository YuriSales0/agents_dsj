import type { FastifyRequest, FastifyReply } from 'fastify';
import type { Role } from '../types/index.js';

const VALID_ROLES: readonly Role[] = [
  'head_geral',
  'head_ops',
  'head_mkt',
  'designer',
  'coord_pos',
] as const;

declare module 'fastify' {
  interface FastifyRequest {
    userRole?: Role;
  }
}

export async function roleContext(req: FastifyRequest, _reply: FastifyReply): Promise<void> {
  const header = req.headers['x-user-role'];
  if (typeof header === 'string' && (VALID_ROLES as readonly string[]).includes(header)) {
    req.userRole = header as Role;
  }
}

export function requireRole(...allowed: Role[]) {
  return async (req: FastifyRequest, reply: FastifyReply): Promise<void> => {
    if (!req.userRole) {
      reply.status(401).send({ error: 'Unauthorized', message: 'header X-User-Role ausente' });
      return;
    }
    if (!allowed.includes(req.userRole)) {
      reply.status(403).send({
        error: 'Forbidden',
        message: `role ${req.userRole} nao pode executar esta acao`,
      });
    }
  };
}
