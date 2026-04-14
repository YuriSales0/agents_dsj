import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { registerErrorHandler } from './middleware/error-handler.js';
import { roleContext } from './middleware/auth.js';
import { decisionsRoutes } from './routes/decisions.js';
import { rulesRoutes } from './routes/rules.js';
import { approvalRoutes } from './routes/approval.js';
import { storeGateRoutes } from './routes/store-gate.js';
import { financialRoutes } from './routes/financial.js';
import { webhookRoutes } from './routes/webhooks.js';

async function start(): Promise<void> {
  const app = Fastify({
    logger: {
      level: process.env.LOG_LEVEL ?? 'info',
      transport:
        process.env.NODE_ENV === 'development'
          ? { target: 'pino-pretty', options: { colorize: true } }
          : undefined,
    },
  });

  await app.register(cors, { origin: true });
  await app.register(swagger, {
    openapi: {
      info: {
        title: 'agents_dsj API',
        description: 'Backend da operacao AI-First E-Commerce',
        version: '0.1.0',
      },
    },
  });
  await app.register(swaggerUi, { routePrefix: '/docs' });

  app.addHook('preHandler', roleContext);

  registerErrorHandler(app);

  app.get('/api/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }));

  await app.register(decisionsRoutes);
  await app.register(rulesRoutes);
  await app.register(approvalRoutes);
  await app.register(storeGateRoutes);
  await app.register(financialRoutes);
  await app.register(webhookRoutes);

  const port = Number(process.env.PORT ?? 3001);
  await app.listen({ port, host: '0.0.0.0' });
  app.log.info(`agents_dsj backend em http://localhost:${port} (docs em /docs)`);
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[backend] falha ao iniciar:', err);
  process.exit(1);
});
