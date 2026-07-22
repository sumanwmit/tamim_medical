import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { RefreshCw } from 'lucide-react';

// Lazy loading pages per prompt requirements
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center text-slate-600 dark:text-slate-400">
    <RefreshCw className="w-8 h-8 text-emerald-600 animate-spin mb-3" />
    <p className="text-xs font-semibold tracking-wider uppercase text-emerald-700 dark:text-emerald-400">
      Loading Tamim Medical Agency...
    </p>
  </div>
);

export default function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}
