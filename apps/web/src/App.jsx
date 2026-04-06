
import React, { useEffect } from 'react';
import { Route, Routes, BrowserRouter as Router, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import Hero from './components/Hero.jsx';
import ArsenalSection from './components/ArsenalSection.jsx';
import AIAction from './components/AIAction.jsx';
import Footer from './components/Footer.jsx';
import KellyAIChat from './components/KellyAI/KellyAIChat.jsx';
import InstallPWA from './components/InstallPWA.jsx';

function App() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js').then((registration) => {
          console.log('ServiceWorker registration successful with scope: ', registration.scope);
        }, (err) => {
          console.log('ServiceWorker registration failed: ', err);
        });
      });
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <InstallPWA />
      <div className="min-h-screen bg-background text-foreground">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <ArsenalSection />
              <AIAction />
              <Footer />
            </>
          } />
          <Route path="/chat" element={<Navigate to="/kelly-ai" replace />} />
          <Route path="/kelly-ai" element={<KellyAIChat />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
