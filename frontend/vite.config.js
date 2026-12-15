import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  if (command === 'build') return {};

  const env = loadEnv(mode, process.cwd(), '');
  const port = Number(env.FRONTEND_PORT);

  if (!Number.isInteger(port) || port < 1 || port > 65535 || !env.API_TARGET) {
    throw new Error('Isi FRONTEND_PORT (1–65535) dan API_TARGET di environment.');
  }

  return {
    server: {
      port,
      strictPort: true,
      proxy: {
        '/api': { target: env.API_TARGET },
      },
    },
  };
});
