
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ChevronsUpDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const games = [
  "Free Fire", 
  "Fortnite", 
  "Call Of Duty", 
  "Pubg Mobile", 
  "Brawl Stars", 
  "Bloodstrike", 
  "eFootball", 
  "Minecraft", 
  "Gta", 
  "Clash of Clans", 
  "League of Legends", 
  "Mobile Legends", 
  "Subway Surfers"
];

const Hero = () => {
  const navigate = useNavigate();
  const [currentGameIndex, setCurrentGameIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentGameIndex((prevIndex) => (prevIndex + 1) % games.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Helmet>
        <title>L'IA des Gamers - Domine tes Games avec l'Intelligence Artificielle</title>
        <meta name="description" content="Génère tes sensibilités parfaites, tes stratégies de rush et tes idées de vidéos en quelques secondes avec L'IA Ultime pour Gamers." />
      </Helmet>
      
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585065839901-0685055d8b57" 
            alt="Gaming setup with RGB lighting and multiple monitors"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/95 via-[#0a0a0a]/90 to-[#0a0a0a]/95"></div>
        </div>

        {/* Animated Gradient Overlay */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
        </motion.div>

        {/* Animated Particles Effect */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                y: [null, Math.random() * window.innerHeight],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10, 
                repeat: Infinity,
                ease: 'linear'
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4 glow-blue-text"
            style={{ letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            L'IA Ultime pour Dominer tes Games
          </motion.h1>

          {/* Dynamic Game Ticker */}
          <motion.div 
            className="flex items-center justify-center gap-3 text-3xl sm:text-4xl md:text-5xl font-bold mb-8 h-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="text-foreground/80 font-medium text-2xl sm:text-3xl">sur</span>
            <div className="relative flex items-center justify-center overflow-hidden h-full min-w-[220px] sm:min-w-[320px]">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={currentGameIndex}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute text-secondary glow-red-text whitespace-nowrap font-['Rajdhani'] tracking-wide"
                >
                  {games[currentGameIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <ChevronsUpDown className="w-8 h-8 sm:w-10 sm:h-10 text-secondary animate-pulse-glow" />
          </motion.div>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Génère tes sensibilités parfaites, tes stratégies de rush et tes idées de vidéos en quelques secondes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button 
              onClick={() => navigate('/chat')}
              className="bg-secondary text-secondary-foreground px-10 py-5 rounded-lg text-lg font-semibold glow-red hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-lg"
            >
              DÉCOUVRE NOTRE IA
            </button>
          </motion.div>
        </div>

        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-0"></div>
      </section>
    </>
  );
};

export default Hero;
