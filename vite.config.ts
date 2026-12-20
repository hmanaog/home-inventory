import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  if (command === 'build') {
    const env = loadEnv(mode, import.meta.dirname);
    const project = env.VITE_FIREBASE_PROJECT_ID;
    if (!project || !env.VITE_FIREBASE_API_KEY) {
      throw new Error(
        'Fill in .env.production first. See "Put online" in README.md.',
      );
    }
    // Set by `firebase deploy`. The rules and the app must reach the same project.
    const target = process.env.GCLOUD_PROJECT;
    if (target && target !== project) {
      throw new Error(
        `Deploying to ${target}, but .env.production names ${project}.`,
      );
    }
  }
  return { plugins: [react()] };
});
