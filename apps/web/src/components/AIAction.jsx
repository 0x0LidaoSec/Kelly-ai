
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';

const qaPairs = [
  {
    question: "Qui a créé Free Fire ?",
    answer: "Free Fire a été développé par 111 Dots Studio et édité par Garena, une filiale du groupe Sea Limited, spécialement conçu pour exceller sur les plateformes mobiles."
  },
  {
    question: "Qui est le plus populaire entre Fortnite et Free Fire ?",
    answer: "Sur mobile, Free Fire domine avec plus d'un milliard de téléchargements mondiaux. Fortnite reste cependant le roi incontesté sur PC et Consoles."
  },
  {
    question: "Quelle est la meilleure sensi pour des headshots ?",
    answer: "Cela dépend de ton DPI, mais une excellente base est : Général à 100, Viseur Point Rouge à 90, et Lunette x2 à 85. Ajuste ensuite selon ton écran."
  },
  {
    question: "Comment réussir ses rotations en fin de partie ?",
    answer: "Joue la bordure de la zone bleue, utilise des fumigènes pour te couvrir à découvert, et garde toujours le contrôle de la hauteur (high ground)."
  },
  {
    question: "Donne-moi une idée de vidéo virale.",
    answer: "Concept : Je teste la pire arme du jeu en mode classé (Ranked) ! Montre tes meilleurs clips avec un montage très dynamique et une miniature agressive."
  }
];

const AIAction = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [phase, setPhase] = useState('typing'); // 'typing', 'waiting', 'fading'

  useEffect(() => {
    const currentQA = qaPairs[currentIndex];

    if (phase === 'typing') {
      if (displayedText.length < currentQA.answer.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentQA.answer.slice(0, displayedText.length + 1));
        }, 50); // 50ms per character
        return () => clearTimeout(timeout);
      } else {
        setPhase('waiting');
      }
    } else if (phase === 'waiting') {
      const timeout = setTimeout(() => {
        setPhase('fading');
      }, 3500); // Wait 3.5 seconds before fading
      return () => clearTimeout(timeout);
    } else if (phase === 'fading') {
      const timeout = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % qaPairs.length);
        setDisplayedText('');
        setPhase('typing');
      }, 500); // 500ms fade out duration
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, displayedText, phase]);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary glow-blue-text">
            L'IA en Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvre comment notre IA répond à tes questions en temps réel
          </p>
        </motion.div>

        <motion.div
          className="bg-[#111111] border-glow rounded-2xl overflow-hidden shadow-2xl glow-blue h-[400px] md:h-[500px] flex flex-col"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Terminal Header */}
          <div className="bg-[#1a1a1a] border-b border-primary/20 px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="flex-1 text-center flex items-center justify-center gap-2 text-muted-foreground text-sm font-medium">
              <Terminal className="w-4 h-4" />
              <span>ia-gamers-terminal.exe</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 md:p-8 flex-1 overflow-y-auto font-['Poppins'] text-lg md:text-xl leading-relaxed flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === 'fading' ? 0 : 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-3xl mx-auto w-full"
              >
                {/* Question */}
                <div className="mb-6 flex gap-4">
                  <span className="text-secondary font-bold glow-red-text shrink-0">User:</span>
                  <span className="text-secondary font-bold glow-red-text">
                    {qaPairs[currentIndex].question}
                  </span>
                </div>

                {/* Answer */}
                <div className="flex gap-4">
                  <span className="text-primary font-bold glow-blue-text shrink-0">IA:</span>
                  <div className="text-foreground">
                    {displayedText}
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-2 h-5 bg-primary ml-1 align-middle glow-blue"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIAction;
