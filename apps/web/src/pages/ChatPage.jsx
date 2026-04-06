
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Send, Lock, Unlock, ArrowLeft, Sparkles, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import apiServerClient from '@/lib/apiServerClient.js';

const ChatPage = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]); // Start empty
  const [inputValue, setInputValue] = useState('');
  const [requestsRemaining, setRequestsRemaining] = useState(3);
  const [isVIP, setIsVIP] = useState(false);
  const [vipCode, setVipCode] = useState('');
  const [vipError, setVipError] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const storedRequests = localStorage.getItem('requestsRemaining');
    const storedVIP = localStorage.getItem('isVIP');
    
    if (storedRequests !== null) {
      setRequestsRemaining(parseInt(storedRequests, 10));
    }
    if (storedVIP === 'true') {
      setIsVIP(true);
    }
  }, []);

  // Save state to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('requestsRemaining', requestsRemaining.toString());
    localStorage.setItem('isVIP', isVIP.toString());
  }, [requestsRemaining, isVIP]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    if (!isVIP && requestsRemaining <= 0) return;

    const userText = inputValue.trim();
    const newUserMsg = {
      id: Date.now(),
      role: 'user',
      content: userText
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    if (!isVIP) {
      setRequestsRemaining(prev => prev - 1);
    }

    const loadingId = Date.now() + 1;
    setMessages(prev => [...prev, { id: loadingId, role: 'loading' }]);

    try {
      const response = await apiServerClient.fetch('/mammouth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userText })
      });

      const data = await response.json();

      if (response.ok && data.answer) {
        setMessages(prev => prev.map(msg => 
          msg.id === loadingId 
            ? { id: Date.now() + 2, role: 'ai', content: data.answer }
            : msg
        ));
      } else {
        let errorMsg = "Erreur de connexion à l'IA. Réessaye!";
        if (response.status === 400) errorMsg = "Erreur: Question vide ou invalide.";
        if (response.status === 502) errorMsg = "Erreur: Impossible de contacter l'IA.";
        throw new Error(data.error || errorMsg);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => prev.map(msg => 
        msg.id === loadingId 
          ? { id: Date.now() + 2, role: 'error', content: error.message || "Erreur de connexion à l'IA. Réessaye!" }
          : msg
      ));
      // Restore counter on error
      if (!isVIP) {
        setRequestsRemaining(prev => prev + 1);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handleVipSubmit = (e) => {
    e.preventDefault();
    if (vipCode.trim().toUpperCase() === 'KELLY-VIP-2026') {
      setIsVIP(true);
      setVipError('');
      setVipCode('');
    } else {
      setVipError('Code VIP invalide. Veuillez réessayer.');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>Chat IA - L'IA des Gamers</title>
        <meta name="description" content="Discute avec l'IA ultime pour les gamers. Obtiens tes sensibilités et stratégies en temps réel." />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-primary/20 px-4 py-4 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline font-medium">Retour</span>
          </button>
          
          <div className="flex items-center gap-3">
            <Sparkles className={`w-5 h-5 ${isVIP ? 'text-primary' : 'text-secondary'}`} />
            <h1 className="font-['Rajdhani'] text-xl sm:text-2xl font-bold tracking-wide">
              {isVIP ? (
                <span className="text-primary glow-blue-text">Accès VIP Illimité</span>
              ) : (
                <span className="text-secondary glow-red-text">
                  Requêtes gratuites restantes : {requestsRemaining}/3
                </span>
              )}
            </h1>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 flex flex-col gap-6">
        
        {/* Messages Container */}
        <div className="flex-1 bg-chat rounded-2xl border border-primary/10 p-4 sm:p-6 overflow-y-auto flex flex-col gap-6 shadow-2xl min-h-[400px]">
          {messages.length === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-80 px-4">
              <Sparkles className="w-12 h-12 text-primary mb-4" />
              <div className="space-y-3 max-w-lg font-['Rajdhani']">
                <p className="text-xl sm:text-2xl text-primary font-bold tracking-wider leading-relaxed">
                  Pose-moi toutes sortes de questions sur le gaming, je réponds à tout !
                </p>
                <p className="text-base sm:text-lg text-primary/80 tracking-wide font-medium">
                  Besoin d'un script pour une vidéo ? Je suis là, n'hésite pas.
                </p>
              </div>
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'user' && (
                  <div className="max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-[15px] sm:text-base leading-relaxed bg-user-chat border-glow-red text-white rounded-tr-sm">
                    {msg.content}
                  </div>
                )}

                {msg.role === 'ai' && (
                  <div className="max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-[15px] sm:text-base leading-relaxed bg-ai-chat border border-primary/30 text-primary rounded-tl-sm shadow-[0_4px_20px_rgba(0,212,255,0.05)] whitespace-pre-wrap">
                    {msg.content}
                  </div>
                )}

                {msg.role === 'error' && (
                  <div className="max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-[15px] sm:text-base leading-relaxed bg-destructive/10 border border-destructive/50 text-destructive rounded-tl-sm flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{msg.content}</span>
                  </div>
                )}

                {msg.role === 'loading' && (
                  <div className="max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-[15px] sm:text-base leading-relaxed bg-ai-chat border border-primary/30 text-primary/70 rounded-tl-sm flex items-center gap-3">
                    <span className="font-medium">L'IA réfléchit...</span>
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full typing-dot"></span>
                      <span className="w-1.5 h-1.5 bg-primary rounded-full typing-dot"></span>
                      <span className="w-1.5 h-1.5 bg-primary rounded-full typing-dot"></span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Section or VIP Unlock */}
        <div className="mt-auto">
          {!isVIP && requestsRemaining <= 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-chat border-glow-red rounded-2xl p-6 sm:p-8 text-center"
            >
              <Lock className="w-12 h-12 text-secondary mx-auto mb-4 glow-red-text" />
              <h3 className="text-2xl font-['Rajdhani'] font-bold text-foreground mb-2">
                Limite Gratuite Atteinte
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Tu as utilisé tes 3 requêtes gratuites. Débloque l'accès VIP pour continuer à dominer tes games sans limite.
              </p>
              
              <form onSubmit={handleVipSubmit} className="max-w-md mx-auto flex flex-col gap-4">
                <div className="relative">
                  <input
                    type="text"
                    value={vipCode}
                    onChange={(e) => setVipCode(e.target.value)}
                    placeholder="Entrez votre Pass VIP..."
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                  />
                  {vipError && (
                    <p className="text-destructive text-sm mt-2 text-left">{vipError}</p>
                  )}
                </div>
                <button 
                  type="submit"
                  className="w-full bg-secondary text-secondary-foreground font-semibold py-3 rounded-xl glow-red hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <Unlock className="w-5 h-5" />
                  Débloquer l'accès
                </button>
              </form>
              
              <div className="mt-6">
                <a 
                  href="https://www.kellygaming.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors font-medium"
                >
                  Acheter un Pass VIP
                </a>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSendMessage} className="relative flex items-end gap-2">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                  }
                }}
                placeholder="Pose ta question (Sensi, Stratégie, Vidéo...)"
                className="w-full bg-chat border border-primary/20 rounded-2xl pl-4 pr-16 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none min-h-[60px] max-h-[150px]"
                rows={1}
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="absolute right-2 bottom-2 p-3 bg-secondary text-secondary-foreground rounded-xl hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.95] glow-red"
                aria-label="Générer"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChatPage;
