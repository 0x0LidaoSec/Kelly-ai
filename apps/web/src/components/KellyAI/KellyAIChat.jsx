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
import { AnimatedAIChat } from '../ui/animated-ai-chat';


const GAME_STYLES = ['ðŸŽ¯ Headshot', 'âš¡ Rush', 'âš–ï¸ Balanced', 'ðŸ”« Sniper'];
const PLAYER_LEVELS = ['ðŸŒ± DÃ©butant', 'ðŸ“ˆ IntermÃ©diaire', 'ðŸ† AvancÃ©', 'ðŸ‘‘ CompÃ©titif'];

export default function KellyAIChat() {
  const navigate = useNavigate();
  const [platform, setPlatform] = useState(null);
  const [game, setGame] = useState(null);
  const [style, setStyle] = useState('âš–ï¸ Balanced');
  const [level, setLevel] = useState('ðŸ“ˆ IntermÃ©diaire');
  const [aimode, setAimode] = useState('coach'); // 'coach' ou 'youtube'
  const [provider, setProvider] = useState('openai'); // Toujours utiliser OpenRouter
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [customAlert, setCustomAlert] = useState(null);
  const [customConfirm, setCustomConfirm] = useState(null);
  const messagesEndRef = useRef(null);
  
  const STORAGE_KEY = 'kelly-ai-history';

  // Charger l'historique depuis localStorage au dÃ©marrage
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

  // Sauvegarder l'historique Ã  chaque changement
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
      setCustomAlert('Veuillez sÃ©lectionner une plateforme et un jeu avant de poser une question. ðŸŽ®');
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
      newMsgs.push({ role: 'assistant', content: 'ðŸ’¡ Sponsors : Petite pause promo ! Tu veux dominer encore plus ?\n\nTu peux acheter des diamants Free Fire, abonnements et cartes de jeu Ã  petit prix et sans carte bancaire sur notre boutique officielle.\n\nâœ… Paiement 100% sÃ©curisÃ© via Mobile Money\nâš¡ Livraison en moins de 5 minutes\n\nðŸ‘‰ Rends-toi sur kellyyt.com pour faire le plein !' });
    }
    return newMsgs;
});
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `â',
      onConfirm: () => {
        setMessages([]);
        localStorage.removeItem(STORAGE_KEY);
        setCustomConfirm(null);
      }
    });
  };


  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  const renderConfig = () => (
    <div className="space-y-6 px-1 py-4">
      <div className="flex items-center justify-between mb-4 px-2">
         <h2 className="text-[17px] font-bold text-secondary tracking-wide mb-1">Configuration</h2>
      </div>

      <div className="space-y-4">
        {/* Plateforme & Jeu */}
        <div className="space-y-4 pb-2">
          <PlatformSelector selected={platform} onSelect={setPlatform} />
          <GameSelector platform={platform} selected={game} onSelect={setGame} />
        </div>

        {/* Mode IA */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em] flex items-center gap-1 mx-1 mt-6 mb-2">
            MODE IA <Sparkles className="w-3.5 h-3.5 text-secondary" />
          </label>
          <Select value={aimode} onValueChange={setAimode}>
            <SelectTrigger className="bg-[#0D0F16] border border-secondary/20 font-medium text-[#E3E4E8] hover:bg-[#13151f] hover:border-secondary/40 transition-all w-full rounded-[14px] h-[48px] px-4">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#0D0F16] border border-secondary/20 text-[#E3E4E8] rounded-xl">
              <SelectItem value="coach">ðŸŽ® Coach & SensibilitÃ©</SelectItem>
              <SelectItem value="youtube">ðŸŽ¬ Script VidÃ©o YouTube</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Style */}
        {aimode === 'coach' && (
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em] mx-1 mt-6 mb-2 block">
              STYLE
            </label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger className="bg-[#0D0F16] border border-secondary/20 font-medium text-[#E3E4E8] hover:bg-[#13151f] hover:border-secondary/40 transition-all w-full rounded-[14px] h-[48px] px-4">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#0D0F16] border border-secondary/20 text-[#E3E4E8] rounded-xl">
                {GAME_STYLES.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Level */}
        {aimode === 'coach' && (
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em] mx-1 mt-6 mb-2 block">
              NIVEAU
            </label>
            <Select value={level} onValueChange={setLevel}>
              <SelectTrigger className="bg-[#0D0F16] border border-secondary/20 font-medium text-[#E3E4E8] hover:bg-[#13151f] hover:border-secondary/40 transition-all w-full rounded-[14px] h-[48px] px-4">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#0D0F16] border border-secondary/20 text-[#E3E4E8] rounded-xl">
                {PLAYER_LEVELS.map((l) => (
                  <SelectItem key={l} value={l}>{l}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* YouTube Button */}
        {aimode === 'youtube' && game && (
          <Button
            onClick={async () => {
              const q = `Donne moi 3 Ã  5 idÃ©es de vidÃ©os YouTube hyper virales pour ${game}, puis Ã©cris un script complet pour l'une d'entre elles.`;
              setInput(q);
              if(window.innerWidth < 1024) setSidebarOpen(false);
            }}
            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white rounded-xl mt-4"
            size="sm"
          >
            ðŸŽ¬ GÃ©nÃ©rer IdÃ©es YouTube
          </Button>
        )}

        {/* Clear History */}
        {messages.length > 0 && (
          <Button
            onClick={() => {
              clearHistory();
              if(window.innerWidth < 1024) setSidebarOpen(false);
            }}
            className="w-full bg-muted/30 border-border hover:bg-muted rounded-xl mt-4 text-sm font-medium"
            variant="outline"
          >
            ðŸ—‘ï¸ Effacer l'historique
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-[100dvh] bg-background text-foreground font-sans overflow-hidden w-full relative">
      
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Desktop */}
      <aside className={`hidden lg:flex flex-col bg-card border-r border-border shrink-0 z-20 shadow-[4px_0_24px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 ease-in-out ${isDesktopCollapsed ? 'w-[72px]' : 'w-[260px]'}`}>

        {isDesktopCollapsed && (
             <div className="flex-1 overflow-y-auto no-scrollbar py-4 px-2 flex flex-col items-center gap-6">
                <div onClick={() => setIsDesktopCollapsed(false)} className="bg-secondary text-primary-foreground w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm cursor-pointer hover:opacity-80 transition-opacity" title="Kelly AI">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-muted/50 text-muted-foreground flex items-center justify-center hover:text-secondary hover:bg-secondary/10 cursor-pointer transition-colors shadow-sm border border-border/50 mt-4" title="Configuration" onClick={() => setIsDesktopCollapsed(false)}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                </div>
                <div className="w-10 h-10 rounded-xl bg-muted/50 text-muted-foreground flex items-center justify-center hover:text-secondary hover:bg-secondary/10 cursor-pointer transition-colors shadow-sm border border-border/50" title="Plateforme" onClick={() => setIsDesktopCollapsed(false)}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M6 12h4"></path><path d="M14 12h4"></path><path d="M16 10v4"></path></svg>
                </div>
             </div>
        )}

        {!isDesktopCollapsed && (
            <div className="flex-1 overflow-y-auto no-scrollbar p-3 relative">
              {renderConfig()}
            </div>
        )}

      </aside>

      {/* Sidebar - Mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            className="fixed inset-y-0 left-0 z-50 w-[280px] bg-card border-r border-border flex flex-col lg:hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-3 border-b border-border/50">
               <div className="flex-1"></div>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-2 ml-2 text-muted-foreground hover:text-foreground rounded-md hover:bg-muted"
              >
                 <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-3">
              {renderConfig()}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative min-w-0 bg-background/50">
        {/* Header - Mobile & Desktop Toggle */}
        <header className="h-14 flex items-center px-4 shrink-0 sticky top-0 bg-transparent z-10 w-full justify-between mt-2 border-b border-border/10 pb-2">
          
          {/* Left Side: Toggles + Logo */}
          <div className="flex items-center gap-3">
            {/* Desktop Toggle */}
            <button 
              onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)} 
              className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full bg-background hover:bg-secondary/10 text-muted-foreground hover:text-secondary border border-secondary/20 shadow-sm transition-all duration-300"
              title={isDesktopCollapsed ? "Ouvrir la sidebar" : "Fermer la sidebar"}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className={`transition-transform duration-300 ease-in-out text-secondary ${isDesktopCollapsed ? 'rotate-180' : 'rotate-0'}`}
              >
                <path d="m15 18-6-6 6-6"/>
              </svg>
            </button>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="lg:hidden flex items-center justify-center w-8 h-8 rounded-full bg-background hover:bg-muted text-muted-foreground hover:text-foreground border border-secondary/20 shadow-sm transition-all duration-300"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="rotate-180 text-secondary"
              >
                <path d="m15 18-6-6 6-6"/>
              </svg>
            </button>

            {/* Logo Kelly AI */}
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              <span className="font-bold text-lg text-secondary">Kelly AI</span>
            </div>
          </div>

          {/* Right Side: Slogan */}
          <div className="hidden md:flex items-center text-sm font-medium text-muted-foreground">
            Ton coach gaming professionnel ðŸŽ®
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 w-full overflow-hidden flex flex-col relative h-full">
           <AnimatedAIChat 
              value={input}
              setValue={setInput}
              isTyping={loading}
              handleSendMessage={handleSend}
              messages={messages}
              commands={[
                  { icon: <Sparkles className="w-4 h-4" />, label: "GÃ©nÃ©rer IdÃ©es YouTube", description: "VidÃ©os virales", prefix: "/youtube" },
                  { icon: <Sparkles className="w-4 h-4" />, label: "SensibilitÃ© Android", description: "Trouve ta sensi Android", prefix: "/sensi android" },
                  { icon: <Sparkles className="w-4 h-4" />, label: "SensibilitÃ© iPhone", description: "Trouve ta sensi iOS", prefix: "/sensi ios" },
              ]}
              headerTitle={null}
              headerSubtitle={
                messages.length === 0 ? (
                  <div className="mt-8 flex flex-col items-center justify-center text-center px-4 h-full w-full">
                    <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-secondary/20">
                        <Sparkles className="w-8 h-8 text-secondary" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">Comment puis-je t'aider ?</h1>
                    <p className="text-muted-foreground max-w-md mx-auto text-sm md:text-base leading-relaxed">
                      Pose-moi des questions sur tes rÃ©glages gaming, demande-moi d'analyser tes extraits, 
                      ou gÃ©nÃ¨re un script pour ta prochaine vidÃ©o YouTube.
                    </p>
                  </div>
                ) : null
              }
            />
        </div>

      </main>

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