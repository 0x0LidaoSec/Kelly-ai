import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, Sparkles, ArrowLeft, AlertTriangle, Check, X } from 'lucide-react';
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


const GAME_STYLES = ['🎯 Headshot', '⚡ Rush', '⚖️ Balanced', '🔫 Sniper'];
const PLAYER_LEVELS = ['🌱 Débutant', '📈 Intermédiaire', '🏆 Avancé', '👑 Compétitif'];

export default function KellyAIChat() {
  const navigate = useNavigate();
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
      newMsgs.push({ role: 'assistant', content: '💡 **Sponsors : Petite pause promo ! Tu veux dominer encore plus ?**\n\nTu peux acheter des **diamants Free Fire, abonnements et cartes de jeu à petit prix** et sans carte bancaire sur notre boutique officielle.\n\n✅ Paiement 100% sécurisé via Mobile Money\n⚡ Livraison en moins de 5 minutes\n\n👉 **Rends-toi sur [Kellyyt.com](https://kellyyt.com/) pour faire le plein !**' });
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
      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header with Back Button */}
          <div className="flex items-center justify-between mb-8">
            <Button
              onClick={() => navigate('/')}
              variant="ghost"
              className="text-secondary hover:bg-secondary/20"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Retour
            </Button>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 glow-red-text" />
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-secondary via-red-400 to-red-500 bg-clip-text text-transparent glow-red-text">
                Kelly AI
              </h1>
              <Sparkles className="w-8 h-8 glow-red-text" />
            </div>
            <p className="text-muted-foreground text-lg">
              Ton coach gaming professionnel | Sensibilité optimale en quelques secondes 🎮
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar - Configuration */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-background/60 border-secondary/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg text-secondary">Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <PlatformSelector selected={platform} onSelect={setPlatform} />
                  <GameSelector platform={platform} selected={game} onSelect={setGame} />

                  {/* Mode IA */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-secondary uppercase tracking-wider flex items-center gap-1">
                      Mode IA
                      <Sparkles className="w-3 h-3 text-secondary" />
                    </label>
                    <Select value={aimode} onValueChange={setAimode}>
                      <SelectTrigger className="bg-background/40 border-secondary/30 text-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background/90 border-secondary/30">
                        <SelectItem value="coach">🎮 Coach & Sensibilité</SelectItem>
                        <SelectItem value="youtube">🎬 Script Vidéo YouTube</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Style (cáché si YouTube) */}
                  {aimode === 'coach' && (
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-secondary uppercase tracking-wider">
                        Style
                      </label>
                      <Select value={style} onValueChange={setStyle}>
                        <SelectTrigger className="bg-background/40 border-secondary/30 text-foreground">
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
                        <SelectTrigger className="bg-background/40 border-secondary/30 text-foreground">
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
                        const q = `Donne moi 3 à 5 idées de vidéos YouTube hyper virales pour \${game}, puis écris un script complet pour l'une d'entre elles.`;
                        setInput(q);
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
                      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground glow-red"
                      size="sm"
                    >
                      🗑️ Effacer l'historique
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-3 space-y-4 flex flex-col">
              <Card className="bg-background/60 border-secondary/30 backdrop-blur-sm h-[55vh] min-h-[400px] lg:h-[600px] flex flex-col">
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col">
                  <AnimatePresence>
                    {messages.length === 0 ? (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col items-center justify-center text-muted-foreground text-center space-y-4"
                      >
                        <Sparkles className="w-12 h-12 text-secondary/50" />
                        <div className="space-y-2">
                          <p className="text-lg font-medium text-foreground">
                            Pose-moi toutes sortes de questions sur le gaming, je réponds à tout !
                          </p>
                          <p className="text-base text-muted-foreground">
                            Besoin d'un script pour une vidéo ? Je suis là, n'hésite pas.
                          </p>
                        </div>
                      </motion.div>
                    ) : (
                      messages.map((msg, idx) => (
                        <motion.div
                          key={`msg-${idx}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`w-fit max-w-[85%] md:max-w-[75%] lg:max-w-[65%] px-4 py-3 rounded-xl shadow-md ${
                              msg.role === 'user'
                                ? 'bg-secondary text-secondary-foreground glow-red rounded-tr-none'
                                : 'bg-background/80 text-foreground border border-secondary/30 rounded-tl-none'
                            }`}
                          >
                            <p className="text-sm md:text-base whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                          </div>
                        </motion.div>
                      ))
                    )}
                    {loading && (
                      <motion.div
                        key="loader"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        className="flex w-full justify-start mt-4"
                      >
                        <div className="bg-background/80 px-4 py-3 rounded-xl rounded-tl-none flex items-center gap-3 border border-secondary/30">
                          <Loader2 className="w-5 h-5 animate-spin text-secondary" />
                          <span className="text-sm md:text-base text-muted-foreground">Calcul de l'optimisation en cours...</span>
                        </div>
                      </motion.div>
                    )}
                    <div ref={messagesEndRef} className="h-4" />
                  </AnimatePresence>
                </CardContent>
              </Card>

              {/* Input */}
              <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (!loading) handleSend();
                    }
                  }}
                  placeholder="Pose ta question Ã  Kelly AI..."
                  className="bg-background/40 border-secondary/30 text-foreground resize-none flex-1 min-h-[60px]"
                  rows={2}
                />
                <Button
                  onClick={handleSend}
                  disabled={loading}
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground glow-red disabled:opacity-50 h-auto py-3 sm:py-0 sm:h-[60px] sm:w-[60px] flex items-center justify-center shrink-0 rounded-lg"
                >
                  <Send className="w-5 h-5" />
                  <span className="sm:hidden ml-2 font-semibold">Envoyer</span>
                </Button>
              </div>
            </div>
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
