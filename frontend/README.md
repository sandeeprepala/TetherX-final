# MedFlow Frontend - Modern SaaS-Style Dashboard

This is the high-fidelity React frontend for the MedFlow healthcare platform, optimized with Vite and Framer Motion for premium aesthetics.

## 🚀 Key Technologies
- **React 18** (Vite)
- **Framer Motion** for smooth UI transitions
- **Spline** for 3D interactive models
- **Radix UI** for specialized components (Lucide React)
- **Axios** for backend communication

## 📂 Architecture
- **Route Splitting**: All pages are lazy-loaded via `React.lazy` to minimize initial load.
- **Manual Chunking**: Large libraries like `three` and `@splinetool/react-spline` are isolated into separate vendor bundles for caching efficiency.
- **Glassmorphism System**: Defined in `index.css` with a global `.glass-card` utility.

## ⚡ Development Setup
```bash
npm install
npm run dev
```

## 🏗️ Production Build
```bash
npm run build
```
Check `dist/` for optimized assets.

---
*For full project setup (including Backend and AI API), refer to the [Root README](../README.md).*
