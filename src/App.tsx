import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Layout/Header';
import HeroSection from './components/Sections/HeroSection';
import AutoScrollNews from './components/News/AutoScrollNews';
import NewsGrid from './components/News/NewsGrid';
import Footer from './components/Layout/Footer';
import { NewsProvider } from './context/NewsContext';

function App() {
  return (
    <NewsProvider>
      <div className="min-h-screen bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Header />
          <main>
            <HeroSection />
            <AutoScrollNews />
            <NewsGrid />
          </main>
          <Footer />
        </motion.div>
      </div>
    </NewsProvider>
  );
}

export default App;