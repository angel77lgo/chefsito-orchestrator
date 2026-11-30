import { mergeConfig } from 'vite';
import baseConfig from './vite.config.ts';

export default mergeConfig(baseConfig, {
  server: {
    proxy: {
      '/api': {
        target: 'http://assistant:8000',
        changeOrigin: true
      }
    }
  }
});
