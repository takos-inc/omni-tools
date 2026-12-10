/// <reference types="vitest" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tsconfigPaths from 'vite-tsconfig-paths';
import packageJson from './package.json';
import { execSync } from 'node:child_process';

const commitHash = execSync('git rev-parse --short HEAD').toString().trim();

/**
 * Rewrite unreachable Emscripten/Node `new URL(..., import.meta.url)` asset
 * fallbacks in onnxruntime-web and @embedpdf/snippet to their pinned upstream
 * jsDelivr CDN URLs. At runtime both @imgly/background-removal and @embedpdf
 * already fetch their WASM binaries from CDN; rewriting the dead fallbacks
 * stops Vite from emitting ~29 MiB of unused local copies while keeping 100%
 * of tools functional.
 */
function externalizeFallbackWasmAssets(): Plugin {
  return {
    name: 'externalize-fallback-wasm-assets',
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('onnxruntime-web/dist/ort.')) {
        const next = code
          .replaceAll(
            'new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url)',
            'new URL("https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/ort-wasm-simd-threaded.jsep.wasm")'
          )
          .replaceAll(
            'new URL("ort.bundle.min.mjs",import.meta.url)',
            'new URL(import.meta.url)'
          )
          .replaceAll(
            'new URL("ort.webgpu.bundle.min.mjs",import.meta.url)',
            'new URL(import.meta.url)'
          );
        if (next !== code) return { code: next, map: null };
      }
      if (id.includes('@embedpdf/snippet/dist/direct-engine')) {
        const next = code.replaceAll(
          'new URL("pdfium.wasm",import.meta.url)',
          'new URL("https://cdn.jsdelivr.net/npm/@embedpdf/pdfium@2.15.1/dist/pdfium.wasm")'
        );
        if (next !== code) return { code: next, map: null };
      }
      return null;
    }
  };
}

// https://vitejs.dev/config https://vitest.dev/config
export default defineConfig({
  plugins: [externalizeFallbackWasmAssets(), react(), tsconfigPaths()],
  build: {
    sourcemap: false
  },
  define: {
    'process.env': {},
    __APP_VERSION__: JSON.stringify(packageJson.version),
    __COMMIT_HASH__: JSON.stringify(commitHash)
  },
  optimizeDeps: {
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util']
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: '.vitest/setup',
    include: ['**/*.test.{ts,tsx}']
  },
  worker: { format: 'es' }
});
