import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'node:path'
import AutoImport from 'unplugin-auto-import/vite'

// Default to '/' for local dev, GitHub Pages uses '/Smart-Garage-Doors-queens-website/'
// Set BASE_PATH environment variable for GitHub Pages builds
const base = process.env.BASE_PATH || '/'
const isPreview = process.env.IS_PREVIEW  ? true : false;

// Conditionally load visualizer only when ANALYZE=true
let visualizerPlugin: any = null;
if (process.env.ANALYZE === 'true') {
  try {
    const { visualizer } = require('rollup-plugin-visualizer');
    visualizerPlugin = visualizer({
      open: true,
      filename: 'dist/stats.html',
      gzipSize: true,
      brotliSize: true,
    });
  } catch (e) {
    console.warn('rollup-plugin-visualizer not found. Install it with: npm install -D rollup-plugin-visualizer');
  }
}

// https://vite.dev/config/
export default defineConfig({
  define: {
   __BASE_PATH__: JSON.stringify(base),
   __IS_PREVIEW__: JSON.stringify(isPreview)
  },
  plugins: [
    react(),
    AutoImport({
      imports: [
        {
          'react': [
            'React',
            'useState',
            'useEffect',
            'useContext',
            'useReducer',
            'useCallback',
            'useMemo',
            'useRef',
            'useImperativeHandle',
            'useLayoutEffect',
            'useDebugValue',
            'useDeferredValue',
            'useId',
            'useInsertionEffect',
            'useSyncExternalStore',
            'useTransition',
            'startTransition',
            'lazy',
            'memo',
            'forwardRef',
            'createContext',
            'createElement',
            'cloneElement',
            'isValidElement'
          ]
        },
        {
          'react-router-dom': [
            'useNavigate',
            'useLocation',
            'useParams',
            'useSearchParams',
            'Link',
            'NavLink',
            'Navigate',
            'Outlet'
          ]
        },
        // React i18n
        {
          'react-i18next': [
            'useTranslation',
            'Trans'
          ]
        }
      ],
      dts: true,
    }),
    // Bundle analyzer - only in analyze mode
    visualizerPlugin,
  ].filter(Boolean),
  base,
  esbuild: {
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
    legalComments: 'none', // Remove comments for smaller bundles
  },
  build: {
    sourcemap: false, // Disable sourcemaps in production for faster builds
    outDir: 'out',
    minify: 'esbuild',
    // (A `treeshake` block used to sit here. `build.treeshake` is not a Vite
    // option, so Vite silently ignored it and it never affected the bundle.
    // Removed 2026-09-10. Do NOT "restore" it under rollupOptions without
    // testing: moduleSideEffects:'no-external' can drop side-effect imports.)
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Vendor chunks - more granular splitting for better caching
          if (id.includes('node_modules')) {
            // React core - most stable, rarely changes
            if (id.includes('react') || id.includes('react-dom')) {
              return 'react-core';
            }
            // React Router - stable, changes infrequently
            if (id.includes('react-router')) {
              return 'react-router';
            }
            // Stripe - separate chunk for payment processing
            if (id.includes('@stripe')) {
              return 'stripe-vendor';
            }
            // Recharts - large charting library, separate chunk
            if (id.includes('recharts')) {
              return 'recharts-vendor';
            }
            // i18n - internationalization, separate chunk
            if (id.includes('i18next') || id.includes('react-i18next') || id.includes('i18next-browser-languagedetector')) {
              return 'i18n-vendor';
            }
            // Analytics - separate chunk for tracking
            if (id.includes('@vercel/analytics') || id.includes('web-vitals')) {
              return 'analytics-vendor';
            }
            // All other node_modules - smaller vendor libraries
            return 'vendor';
          }
          // Blog post bodies (content/blog JSON + the loader) stay in their own
          // chunk so only blog routes download them.
          if (/[\\/]content[\\/]blog[\\/]/.test(id) || /contentBlogPosts/.test(id)) {
            return 'blog-content';
          }
          // Shared app code gets ONE named chunk. Without this, Rollup folds a
          // shared module into the first page chunk that imports it, and every
          // page then statically loads other pages' chunks (audit 2026-12-01:
          // /suffern-ny/ pulled in brooklyn → blog-slug → blog, 1,050 kB raw).
          // src/data rides along (all files < 25 kB; the blog loader is caught above)
          // — leaving it out made page chunks claim shared data and form cycles.
          if (/[\\/]src[\\/](components|config|utils|hooks|contexts|lib|data)[\\/]/.test(id)) {
            return 'app-shared';
          }
          // Split large page components for better code splitting.
          // Capture the full path between "pages/" and the "page.tsx" filename so
          // nested per-item routes (service-areas/<city>, services/<service>) each
          // get their own unique chunk name instead of collapsing into one shared
          // chunk keyed off just the first segment (e.g. all 57 city pages used to
          // merge into a single "page-service-areas" chunk, defeating their
          // individual lazy() imports in router/config.tsx).
          if (id.includes('/pages/') && !id.includes('home')) {
            const nested = id.match(/pages\/(.+?)\/page(?:\.tsx|\.jsx|\.ts|\.js)?$/);
            const match = nested || id.match(/pages\/([^/]+)/);
            if (match) {
              const key = match[1].replace(/\//g, '-').replace(/[[\]]/g, '');
              return `page-${key}`;
            }
          }
        },
        // Optimize chunk file names
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
    chunkSizeWarningLimit: 500, // Lower limit for mobile optimization
    reportCompressedSize: true, // Report compressed sizes
    cssCodeSplit: true, // Split CSS per chunk
    target: 'es2015', // Target modern browsers for smaller bundles
    cssTarget: 'es2015', // Better CSS minification
    terserOptions: undefined, // Use esbuild minification (faster)
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  },
  server: {
    port: 3042,
    host: '0.0.0.0',
  }
})
