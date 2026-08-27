import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import healthHandler from './api/health.ts';
import recognizeHandler from './api/recognize-medicine.ts';

function vercelDevServerlessPlugin(): Plugin {
  return {
    name: 'vercel-dev-serverless-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url || '';
        const pathname = url.split('?')[0];

        if (pathname === '/api/health') {
          const vRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code;
              return vRes;
            },
            json(data: any) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
            },
            send(data: any) {
              res.end(typeof data === 'string' ? data : JSON.stringify(data));
            },
          });
          try {
            await healthHandler(req as any, vRes as any);
          } catch (e: any) {
            console.error('Dev /api/health error:', e);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, error: { message: e.message } }));
          }
          return;
        }

        if (pathname === '/api/recognize-medicine') {
          const vRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code;
              return vRes;
            },
            json(data: any) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
            },
            send(data: any) {
              res.end(typeof data === 'string' ? data : JSON.stringify(data));
            },
          });
          try {
            await recognizeHandler(req as any, vRes as any);
          } catch (e: any) {
            console.error('Dev /api/recognize-medicine error:', e);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, error: { message: e.message } }));
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), vercelDevServerlessPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
