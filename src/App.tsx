import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Location from './components/Location';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingActionButton from './components/FloatingActionButton';

const App: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Location />
      <CTA />
      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default App;
