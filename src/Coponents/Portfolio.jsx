import React, { Suspense, lazy } from 'react';
import Navbar from "./Navbar";
import Hero from "./Hero";

// Code splitting! Only loads these chunks when the user actually needs them
const About = lazy(() => import('./About'));
const Service = lazy(() => import('./Service'));
const Work = lazy(() => import('./Works'));
const Contact = lazy(() => import('./Contact'));

// Smooth placeholder to prevent jarring flashes
const LoaderFallback = () => (
    <div className="w-full flex items-center justify-center bg-[#050505] min-h-[50vh]">
        <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
);

const Portfolio = () => {
    return (
        <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-pink-500 selection:text-white">
            <Navbar />
            <Hero />
            
            {/* Suspense handles the asynchronous lazy loading of lower sections */}
            <Suspense fallback={<LoaderFallback />}>
                <About />
                <Service />
                <Work />
                <Contact />
            </Suspense>
        </div>
    );
};

export default Portfolio;