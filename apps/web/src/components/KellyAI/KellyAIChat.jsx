import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, Sparkles, ArrowLeft, AlertTriangle, Check, X, Menu } from 'lucide-react';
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


const GAME_STYLES = ['Target Headshot', 'Rush Fast', 'Balanced Style', 'Sniper Precision'];
const PLAYER_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Competitive'];

export default function KellyAIChat() {
  const navigate = useNavigate();
  const [platform, setPlatform] = useState(null);
  const [game, setGame] = useState(null);
  const [style, setStyle] = useState('Balanced Style');
  const [level, setLevel] = useState('Intermediate');
  const [aimode, setAimode] = useState('coach');
  const [provider, setProvider] = useState('openai'); // Toujours utiliser OpenRouter
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [customAlert, setCustomAlert] = useState(null);
  const [customConfirm, setCustomConfirm] = useState(null);
  const messagesEndRef = useRef(null);
  
  const STORAGE_KEY = 'kelly-ai-history';

  // Load history from localStorage on startup
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (err) {
        console.error('Error loading history:', err);
      }
    }
  }, []);

  // Save history on each change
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
      setCustomAlert('Please select a platform and game before asking a question.');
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
      newMsgs.push({ role: 'assistant', content: 'Check our official store for discounts on games and items at kellyyt.com' });
    }
    return newMsgs;
});
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `An error occurred. Please try again.`
        }
      ]);
    }
    setLoading(false);
  };

  const handleClearHistory = () => {
    setCustomConfirm({
      title: 'Clear Chat History',
      message: 'Are you sure you want to delete all messages?',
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
    <div className="space-y-5 px-2 py-4">
      <div className="flex items-center justify-center mb-4 px-1">
         <h2 className="text-[17px] font-bold text-secondary tracking-wide">Configuration</h2>
      </div>

      <div className="space-y-5">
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
            <SelectItem value="coach">Coach Mode</SelectItem>
            <SelectItem value="youtube">YouTube Script Mode</SelectItem>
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
                {['Target Headshot', 'Rush Fast', 'Balanced Style', 'Sniper Precision'].map((s) => (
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
                {['Beginner', 'Intermediate', 'Advanced', 'Competitive'].map((l) => (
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
              const prompt = 'Give me 3 viral YouTube video ideas for ' + game + ' and write a complete script.';
              setInput(prompt);
              if(window.innerWidth < 1024) setSidebarOpen(false);
            }}
            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white rounded-xl mt-4"
            size="sm"
          >
            Generate YouTube Ideas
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
            🗑️ Clear History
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
        {/* Header - Fixed at Top */}
        <header className="fixed top-0 left-0 right-0 h-14 flex items-center px-4 shrink-0 bg-background/95 backdrop-blur-sm z-40 w-full justify-between border-b border-border/10 lg:left-auto" style={{marginLeft: isDesktopCollapsed ? '72px' : 'calc(260px)'}}>
          <style>{`
            @media (max-width: 1024px) {
              header {
                margin-left: 0 !important;
              }
            }
          `}</style>
          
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
              className="lg:hidden flex items-center justify-center gap-2 px-3 h-8 rounded-full bg-secondary/10 hover:bg-secondary/20 text-secondary hover:text-secondary border border-secondary/40 shadow-md transition-all duration-300 animate-pulse"
              title="Appuyez pour ouvrir la configuration"
            >
              <Menu className="w-4 h-4" />
              <span className="text-xs font-bold">Config</span>
            </button>

            {/* Logo Kelly AI */}
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              <span className="font-bold text-lg text-secondary">Kelly AI</span>
            </div>
          </div>

          {/* Right Side: Slogan */}
          <div className="hidden md:flex items-center text-sm font-medium text-muted-foreground">
            Ton coach gaming professionnel
          </div>
        </header>

        {/* Mobile Hint Banner - Fixed below header */}
        {messages.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden fixed top-14 left-0 right-0 bg-secondary/10 border-b border-secondary/20 px-4 py-3 text-center z-40"
          >
            <div className="text-xs font-medium text-secondary flex items-center justify-center gap-2">
              <span className="animate-pulse text-sm">👆</span>
              <span>Appuye sur "<strong>Config</strong>" pour sélectionner ton jeu et commencer</span>
            </div>
          </motion.div>
        )}

        {/* Chat Area - with top and bottom padding for fixed header/input */}
        <div className="flex-1 w-full flex flex-col relative h-full overflow-hidden" style={{paddingTop: messages.length === 0 ? '112px' : '56px', paddingBottom: 'calc(env(safe-area-inset-bottom) + 110px)'}}>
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
              isFixedInput={true}
              sidebarWidth={isDesktopCollapsed ? 72 : 260}
              headerSubtitle={
                messages.length === 0 ? (
                  <div className="mt-8 flex flex-col items-center justify-center text-center px-4 h-full w-full">
                    <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-secondary/20">
                        <Sparkles className="w-8 h-8 text-secondary" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">Comment puis-je t'aider?</h1>
                    <p className="text-muted-foreground max-w-md mx-auto text-sm md:text-base leading-relaxed">
                      Pose-moi des questions sur tes parametres gaming, demande-moi d'analyser tes extraits, ou genere un script pour ta prochaine video YouTube.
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