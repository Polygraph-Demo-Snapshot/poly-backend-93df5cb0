import { FastifyInstance, RouteShorthandOptions } from 'fastify';
import { appInfoService } from './service.js';

export async function appInfoRoutes(fastify: FastifyInstance) {
  const getAppInfoOpts: RouteShorthandOptions = {
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            title: { type: 'string' },
          },
        },
      },
    },
  };

  fastify.get('/api/app-info', getAppInfoOpts, async () => {
    return appInfoService.getInfo();
  });
}
