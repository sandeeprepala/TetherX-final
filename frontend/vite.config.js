import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    // Raise warning threshold — Spline is inherently large
    chunkSizeWarningLimit: 2200,

    rollupOptions: {
      output: {
        manualChunks(id) {
          // Isolate Spline + Three.js into their own chunks
          if (id.includes('@splinetool/react-spline') || id.includes('@splinetool/runtime')) {
            return 'spline';
          }
          if (id.includes('three') || id.includes('physics') || id.includes('navmesh') || id.includes('boolean')) {
            return 'three-vendors';
          }
          // Group framer-motion separately
          if (id.includes('framer-motion')) {
            return 'framer';
          }
          // React core
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react-vendor';
          }
          // React Router
          if (id.includes('react-router')) {
            return 'router';
          }
        },
      },
    },
  },
})
