This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Page Implementation & Technical Stack

### Core Implementation
The Goldline landing page project is built using Next.js 14 with the App Router architecture, enabling a modern, component-based development approach.

### 3D Dependencies & Visualization
The project leverages Three.js for 3D rendering, creating an immersive experience for visualizing gold price data:
- **Three.js**: Core 3D library for rendering the interactive gold price visualization
- **React Three Fiber**: React renderer for Three.js, allowing declarative 3D components
- **Drei**: Useful helpers and abstractions for React Three Fiber
- **Framer Motion**: For smooth animations and transitions within the 3D space

### Styling & UI Components
- **Tailwind CSS**: Utility-first CSS framework for styling the application
- **Shadcn/ui**: High-quality component library providing pre-built UI components
- **Lucide React**: Beautiful & consistent icon library for UI elements

### Performance Optimization
- **Next.js Image Optimization**: Automatically optimizes images for better performance
- **Dynamic Imports**: Code splitting for 3D components to reduce initial bundle size
- **Web Workers**: Offloading heavy computations for data processing to maintain UI responsiveness

The project demonstrates advanced web development techniques by combining the React ecosystem with powerful 3D visualization capabilities, creating an engaging and informative platform for gold price tracking.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
