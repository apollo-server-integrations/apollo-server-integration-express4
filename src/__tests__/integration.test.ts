import type { ApolloServerOptions, BaseContext } from '@apollo/server';
import { ApolloServer } from '@apollo/server';
import type { CreateServerForIntegrationTestsOptions } from '@apollo/server-integration-testsuite';
import { defineIntegrationTestSuite } from '@apollo/server-integration-testsuite';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import cors from 'cors';
import express, { json } from 'express';
import http from 'http';
import { expressMiddleware } from '..';
import { urlForHttpServer } from './utils';
import * as jestGlobals from '@jest/globals';

async function createServer(
  serverOptions: ApolloServerOptions<BaseContext>,
  testOptions?: CreateServerForIntegrationTestsOptions,
) {
  const app = express();
  const httpServer = http.createServer(app);
  const server = new ApolloServer({
    ...serverOptions,
    plugins: [
      ...(serverOptions.plugins ?? []),
      ApolloServerPluginDrainHttpServer({
        httpServer,
      }),
    ],
  });
  await server.start();

  app.use(
    cors(),
    json(),
    expressMiddleware(server, {
      context: testOptions?.context,
    }),
  );
  await new Promise<void>((resolve) => {
    // Bind the IPv4 loopback address explicitly rather than every address. On
    // macOS, a wildcard bind on an ephemeral port succeeds even if another
    // process is already listening on that port at 127.0.0.1, and requests to
    // `localhost` then reach that process instead of this server, which makes
    // random tests fail now and then.
    httpServer.listen({ port: 0, host: '127.0.0.1' }, resolve);
  });
  return { server, url: urlForHttpServer(httpServer) };
}

defineIntegrationTestSuite(jestGlobals, createServer);
