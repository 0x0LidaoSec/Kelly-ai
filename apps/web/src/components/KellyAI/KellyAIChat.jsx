import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, Sparkles, ArrowLeft, AlertTriangle, Check, X, Settings2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import PlatformSelector from './PlatformSelector';
import GameSelector from './GameSelector';
import { apiClient } from '../../lib/api';
import { AnimatedAIChat } from '../ui/animated-ai-chat';

const sidebarVariants = {
  open: (isDesktop) => ({
    width: isDesktop ? "20rem" : "100%",
    height: isDesktop ? "auto" : "auto",
  }),
  closed: (isDesktop) => ({
    width: isDesktop ? "3.5rem" : "100%",
    height: isDesktop ? "auto" : "3.2rem",
  }),
};

const contentVariants = {
  open: { opacity: 1, display: "flex", filter: "blur(0px)" },
  closed: { opacity: 0, display: "none", filter: "blur(10px)" },
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(true);
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return isDesktop;
}

const GAME_STYLES = ['🎯 Headshot', '⚡ Rush', '⚖️ Balanced', '🔫 Sniper'];
const PLAYER_LEVELS = ['🌱 Débutant', '📈 Intermédiaire', '🏆 Avancé', '👑 Compétitif'];

export default function KellyAIChat() {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const [platform, setPlatform] = useState(null);
  const [game, setGame] = useState(null);
  const [style, setStyle] = useState('⚖️ Balanced');
  const [level, setLevel] = useState('📈 Intermédiaire');
  const [aimode, setAimode] = useState('coach'); // 'coach' ou 'youtube'
  const [provider, setProvider] = useState('openai'); // Toujours utiliser OpenRouter
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [customAlert, setCustomAlert] = useState(null);
  const [customConfirm, setCustomConfirm] = useState(null);
  const messagesEndRef = useRef(null);
  const [showConfig, setShowConfig] = useState(false);
  
  const STORAGE_KEY = 'kelly-ai-history';

  // Charger l'historique depuis localStorage au démarrage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (err) {
        console.error('Erreur chargement historique:', err);
      }
    }
  }, []);

  // Sauvegarder l'historique à chaque changement
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!platform || !game) {
      setCustomAlert('Veuillez sélectionner une plateforme et un jeu avant de poser une question. 🎮');
      return;
    }
    
    if (!input.trim()) {
      return; // Ne rien faire si le message est vide
    }

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const data = await apiClient.post('/chat', {
        message: userMessage,
        platform,
        game,
        style: style.split(' ')[1],
        level: level.split(' ')[1],
        aimode,
        provider,
      });
      
      setMessages((prev) => {
  const newMsgs = [...prev, { role: 'assistant', content: data.reply }];
  const userQs = prev.filter(m => m.role === 'user').length;
    if (userQs > 0 && userQs % 3 === 0) {
      newMsgs.push({ role: 'assistant', content: '💡 Sponsors : Petite pause promo ! Tu veux dominer encore plus ?\n\nTu peux acheter des diamants Free Fire, abonnements et cartes de jeu à petit prix et sans carte bancaire sur notre boutique officielle.\n\n✅ Paiement 100% sécurisé via Mobile Money\n⚡ Livraison en moins de 5 minutes\n\n👉 Rends-toi sur kellyyt.com pour faire le plein !' });
    }
    return newMsgs;
});
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `❌ Erreur réseau ou API: ${error.message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setCustomConfirm({
      message: 'Es-tu sûr(e) de vouloir effacer tout l\'historique ? 🗑️',
      onConfirm: () => {
        setMessages([]);
        localStorage.removeItem(STORAGE_KEY);
        setCustomConfirm(null);
      }
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585065839901-0685055d8b57" 
          alt="Gaming setup"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/95 via-[#0a0a0a]/90 to-[#0a0a0a]/95"></div>
      </div>

      {/* Animated Particles Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-secondary/30 rounded-full"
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
      <div className="relative z-10 p-2 md:p-4 h-[100dvh] flex flex-col">
        <div className="max-w-[1600px] mx-auto w-full flex-1 flex flex-col lg:flex-row gap-4 md:gap-6 min-h-0">
          
          {/* Sidebar - Configuration */}
          <motion.div 
            className="shrink-0 flex flex-col gap-2 bg-background/40 backdrop-blur-md border border-secondary/20 rounded-xl overflow-hidden z-20"
            initial={showConfig ? "open" : "closed"}
            animate={showConfig ? "open" : "closed"}
            variants={sidebarVariants}
            custom={isDesktop}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onMouseEnter={() => window.innerWidth > 1024 && setShowConfig(true)}
            onMouseLeave={() => window.innerWidth > 1024 && setShowConfig(false)}
          >
            {/* Header with Back Button and Mobile Toggle */}
            <div className="flex items-center justify-between p-2 pb-0">
              {showConfig ? (
                <Button
                  onClick={() => navigate('/')}
                  variant="ghost"
                  size="sm"
                  className="text-secondary hover:bg-secondary/20 -ml-2"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retour
                </Button>
              ) : (
                 <Button
                  onClick={() => navigate('/')}
                  variant="ghost"
                  size="icon"
                  className="text-secondary hover:bg-secondary/20 self-center mx-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              )}
              
              <Button 
                variant="ghost" 
                size="icon" 
                className="lg:hidden text-secondary"
                onClick={() => setShowConfig(!showConfig)}
              >
                <Settings2 className="w-4 h-4" />
              </Button>
            </div>

            {/* Desktop Setting toggle visible only when closed */}
            {!showConfig && (
               <Button 
                variant="ghost" 
                size="icon" 
                className="hidden lg:flex text-secondary self-center mt-2"
                onClick={() => setShowConfig(!showConfig)}
              >
                <Settings2 className="w-5 h-5 mx-auto" />
              </Button>
            )}

            <motion.div 
              variants={contentVariants}
              className="flex-col gap-4 overflow-y-auto hide-scrollbar p-3 pt-0 max-h-[60vh] lg:max-h-none h-full"
            >
              <Card className="bg-transparent border-none shadow-none shrink-0">
                <CardHeader className="px-0 py-2">
                  <CardTitle className="text-base text-secondary flex items-center gap-2">
                    <Settings2 className="w-4 h-4" /> Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 px-0">
                  <PlatformSelector selected={platform} onSelect={setPlatform} />
                  <GameSelector platform={platform} selected={game} onSelect={setGame} />

                  {/* Mode IA */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-secondary uppercase tracking-wider flex items-center gap-1">
                      Mode IA
                      <Sparkles className="w-3 h-3 text-secondary" />
                    </label>
                    <Select value={aimode} onValueChange={setAimode}>
                      <SelectTrigger className="bg-background/40 border-secondary/30 text-foreground w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background/90 border-secondary/30">
                        <SelectItem value="coach">🎮 Coach & Sensibilité</SelectItem>
                        <SelectItem value="youtube">🎬 Script Vidéo YouTube</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Style (caché si YouTube) */}
                  {aimode === 'coach' && (
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-secondary uppercase tracking-wider">
                        Style
                      </label>
                      <Select value={style} onValueChange={setStyle}>
                        <SelectTrigger className="bg-background/40 border-secondary/30 text-foreground w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-background/90 border-secondary/30">
                          {GAME_STYLES.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Level (caché si YouTube) */}
                  {aimode === 'coach' && (
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-secondary uppercase tracking-wider">
                        Niveau
                      </label>
                      <Select value={level} onValueChange={setLevel}>
                        <SelectTrigger className="bg-background/40 border-secondary/30 text-foreground w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-background/90 border-secondary/30">
                          {PLAYER_LEVELS.map((l) => (
                            <SelectItem key={l} value={l}>
                              {l}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Bouton pour générer direct (YouTube mode only) */}
                  {aimode === 'youtube' && game && (
                    <Button
                      onClick={async () => {
                        const q = `Donne moi 3 à 5 idées de vidéos YouTube hyper virales pour ${game}, puis écris un script complet pour l'une d'entre elles.`;
                        setInput(q);
                        if (window.innerWidth <= 1024) setShowConfig(false);
                      }}
                      className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg shadow-red-500/20"
                      size="sm"
                    >
                      🎬 Générer Idées YouTube
                    </Button>
                  )}

                  {/* Clear History */}
                  {messages.length > 0 && (
                    <Button
                      onClick={clearHistory}
                      className="w-full bg-secondary/10 border border-secondary/50 hover:bg-secondary/30 text-foreground"
                      size="sm"
                      variant="outline"
                    >
                      🗑️ Effacer l'historique
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col min-h-0 bg-background/50 border border-secondary/20 shadow-2xl lg:shadow-none rounded-2xl lg:rounded-none overflow-hidden backdrop-blur-md">
            <AnimatedAIChat 
              value={input}
              setValue={setInput}
              isTyping={loading}
              handleSendMessage={handleSend}
              messages={messages}
              commands={[
                  { icon: <Sparkles className="w-4 h-4" />, label: "Générer Idées YouTube", description: "Vidéos virales", prefix: "/youtube" },
                  { icon: <Sparkles className="w-4 h-4" />, label: "Sensibilité Android", description: "Trouve ta sensi Android", prefix: "/sensi android" },
                  { icon: <Sparkles className="w-4 h-4" />, label: "Sensibilité iPhone", description: "Trouve ta sensi iOS", prefix: "/sensi ios" },
              ]}
              headerTitle={null}
              headerSubtitle={
                <div className="mt-6 space-y-3 flex flex-col items-center text-center">
                  <p className="text-xl md:text-2xl text-foreground/80 font-semibold leading-relaxed max-w-lg mb-4">Pose-moi toutes sortes de questions sur le gaming, je réponds à tout ! 🎮</p>
                </div>
              }
            />
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background flex-none to-transparent z-0 pointer-events-none"></div>

      {/* Custom Alert Modal */}
      <AnimatePresence>
        {customAlert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setCustomAlert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-secondary/30 rounded-xl shadow-2xl w-full max-w-sm p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-red-500"></div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Attention</h3>
                <p className="text-muted-foreground">{customAlert}</p>
                <Button 
                  onClick={() => setCustomAlert(null)}
                  className="w-full mt-4 bg-secondary text-secondary-foreground hover:bg-secondary/90 glow-red"
                >
                  J'ai compris
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Custom Confirm Modal */}
        {customConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setCustomConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-secondary/30 rounded-xl shadow-2xl w-full max-w-sm p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-700"></div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Confirmation</h3>
                <p className="text-muted-foreground">{customConfirm.message}</p>
                <div className="flex gap-3 w-full mt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setCustomConfirm(null)}
                    className="flex-1 border-secondary/30"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Annuler
                  </Button>
                  <Button 
                    onClick={customConfirm.onConfirm}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Confirmer
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
