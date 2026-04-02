import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      {
        name: 'local-api-middleware',
        configureServer(server) {
          // Make sure process.env contains the API key for our local Node.js API worker
          if (env.VITE_GEMINI_API_KEY) {
            process.env.VITE_GEMINI_API_KEY = env.VITE_GEMINI_API_KEY;
          }

          server.middlewares.use('/api/summarize', async (req, res) => {
            try {
              // Use Vite's SSR loader to run the TS serverless function seamlessly without compiling
              const module = await server.ssrLoadModule('/api/summarize.ts');
              await module.default(req, res);
            } catch (error: any) {
              console.error('API Middleware Error:', error);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: error.message }));
            }
          });
        }
      }
    ],
  }
})
