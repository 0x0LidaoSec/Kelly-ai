const fs = require('fs');

const FILE_PATH = 'src/components/KellyAI/KellyAIChat.jsx';
let content = fs.readFileSync(FILE_PATH, 'utf8');

// 1. Add missing imports
if (content.includes("from 'lucide-react';")) {
  content = content.replace(/import \{([\s\S]*?)\} from 'lucide-react';/, "import {$1, Edit, Settings2, MessageSquarePlus, Menu} from 'lucide-react';");
}
content = content.replace(/handleSend/g, 'handleSend');

// Add showConfig state because dd854eb didn't have it
if (!content.includes('const [showConfig, setShowConfig] = useState(false);')) {
  content = content.replace('const messagesEndRef = useRef(null);', 
    'const messagesEndRef = useRef(null);\n  const [showConfig, setShowConfig] = useState(false);');
}

// Ensure framer motion is imported
if (!content.includes('framer-motion')) {
  content = content.replace("import React,", "import { motion, AnimatePresence } from 'framer-motion';\nimport React,");
}


// Replace everything from `  return (\n      <div className="min-h-screen` until the end of the file.
const returnMarker = '  return (\n      <div className="min-h-screen bg-background text-foreground relative overflow-hidden">';
const match = content.match(/return \(\s*<div className=.min-h-screen/);
const idx = match ? match.index - 2 : -1;

if (idx !== -1) {
  content = content.substring(0, idx);

  const newReturn = `  const isMobile = window.innerWidth < 1024;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#171717] w-[260px] md:w-[300px] text-white p-3 space-y-4 overflow-y-auto hide-scrollbar">
      <div className="flex items-center justify-between pb-2">
        <Button
          onClick={() => navigate('/')}
          variant="ghost"
          size="sm"
          className="text-gray-300 hover:bg-[#212121] hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>

        {showConfig && isMobile && (
           <Button
            onClick={() => setShowConfig(false)}
            variant="ghost"
            size="icon"
            className="text-gray-300 hover:bg-[#212121] lg:hidden"
          >
            <X className="w-5 h-5" />
          </Button>
        )}
      </div>

      

      <div className="space-y-4">
          <PlatformSelector selected={platform} onSelect={setPlatform} />
          <GameSelector platform={platform} selected={game} onSelect={setGame} />

          {/* Mode IA */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1">
              Mode IA
              <Sparkles className="w-3 h-3" />
            </label>
            <Select value={aimode} onValueChange={setAimode}>
              <SelectTrigger className="bg-[#212121] border-[#303030] text-white w-full rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#2f2f2f] border-[#404040] text-white rounded-xl">
                <SelectItem value="coach">🎮 Coach & Sensibilité</SelectItem>
                <SelectItem value="youtube">🎬 Script Vidéo YouTube</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Style (caché si YouTube) */}
          {aimode === 'coach' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Style
              </label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger className="bg-[#212121] border-[#303030] text-white w-full rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#2f2f2f] border-[#404040] text-white rounded-xl">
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
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Niveau
              </label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger className="bg-[#212121] border-[#303030] text-white w-full rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#2f2f2f] border-[#404040] text-white rounded-xl">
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
                const q = \`Donne moi 3 à 5 idées de vidéos YouTube hyper virales pour \${game}, puis écris un script complet pour l'une d'entre elles.\`;
                setInput(q);
                if (window.innerWidth <= 1024) setShowConfig(false);
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all"
              size="sm"
            >
              🎬 Générer Idées YouTube
            </Button>
          )}

           {/* Clear History */}
          {messages.length > 0 && (
            <Button
              onClick={clearHistory}
              className="w-full border-red-900/50 hover:bg-red-900/20 text-red-500 rounded-xl mt-4"
              size="sm"
              variant="outline"
            >
              🗑️ Vider le chat
            </Button>
          )}
      </div>
      
      {/* Bottom User Area mockup */}
      <div className="mt-auto flex items-center gap-3 p-2 hover:bg-[#212121] rounded-xl cursor-default transition-colors">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500 flex items-center justify-center font-bold text-sm shrink-0">
          U
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-sm font-medium truncate">Utilisateur</span>
          <span className="text-xs text-gray-400 truncate">Configure ton IA</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-[100dvh] w-full bg-[#212121] text-white overflow-hidden text-sm">
      
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile Drawer (Sidebar overlay) */}
      <AnimatePresence>
        {showConfig && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfig(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 shadow-2xl lg:hidden max-w-[80vw]"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        
        {/* Top Header (Mobile & Tablet) */}
        <div className="flex lg:hidden items-center justify-between p-3 text-gray-300">
          <Button variant="ghost" size="icon" onClick={() => setShowConfig(true)} className="hover:bg-[#303030] text-gray-300">
            <Menu className="w-6 h-6" />
          </Button>
          <span className="font-semibold text-white tracking-wide">Kelly AI</span>
          <Button variant="ghost" size="icon" onClick={clearHistory} className="hover:bg-[#303030] text-gray-300">
            <Edit className="w-5 h-5" />
          </Button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto px-4 lg:px-12 py-6 scroll-smooth">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0 mb-4 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                <Sparkles className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-3xl font-medium tracking-tight">Par quoi commençons-nous ?</h2>
              <p className="text-gray-400 text-lg">Configure ton coach ou ton idéateur YouTube dans le menu, et lance-toi ! 🎮</p>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full space-y-6 pb-20">
               <AnimatedAIChat messages={messages} />
               {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-2 text-gray-400 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Kelly AI analyse...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Bottom Input Area */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#212121] via-[#212121] to-transparent p-4 pt-10">
          <div className="max-w-3xl mx-auto relative group">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="relative flex items-center w-full">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Message à Kelly AI..."
                className="w-full bg-[#2f2f2f] border-none text-white rounded-2xl py-4 pl-4 pr-14 resize-none hide-scrollbar focus-visible:ring-0 focus-visible:ring-offset-0 shadow-[0_0_15px_rgba(0,0,0,0.1)] transition-colors min-h-[56px] max-h-[200px]"
                rows={1}
                style={{ overflowY: 'auto' }}
              />
              <Button
                type="submit"
                disabled={loading || !input.trim()}
                size="icon"
                className="absolute right-2 bottom-2 rounded-full w-10 h-10 bg-white text-black hover:bg-gray-200 disabled:opacity-50 disabled:bg-[#404040] disabled:text-gray-500 transition-all"
              >
                <div className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center">
                   <ArrowLeft className="w-4 h-4 rotate-90" />
                </div>
              </Button>
            </form>
            <div className="text-center text-xs text-gray-500 mt-2">
              L'IA peut faire des erreurs. Vérifie les informations importantes.
            </div>
          </div>
        </div>

        {/* Custom Modals */}
        <AnimatePresence>
          {customAlert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setCustomAlert(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#2f2f2f] border border-[#404040] rounded-2xl p-6 max-w-sm w-full shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-red-500"></div>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Attention</h3>
                  <p className="text-gray-300">{customAlert}</p>
                  <Button 
                    onClick={() => setCustomAlert(null)}
                    className="w-full bg-white text-black hover:bg-gray-200 rounded-xl"
                  >
                    J'ai compris
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {customConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setCustomConfirm(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#2f2f2f] border border-[#404040] rounded-2xl p-6 max-w-md w-full shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                    <Settings2 className="w-5 h-5 text-blue-500" />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <h3 className="text-xl font-bold text-white tracking-tight">Nouvelle Configuration</h3>
                    <p className="text-gray-300 text-sm">{customConfirm.message}</p>
                    
                    <div className="flex gap-3 pt-2">
                       <Button 
                        onClick={() => setCustomConfirm(null)}
                        variant="outline"
                        className="flex-1 border-[#404040] bg-transparent text-white hover:bg-[#404040] rounded-xl"
                      >
                        Annuler
                      </Button>
                      <Button 
                        onClick={customConfirm.onConfirm}
                        className="flex-1 bg-white text-black hover:bg-gray-200 rounded-xl font-semibold"
                      >
                         <Check className="w-4 h-4 mr-2" />
                        Confirmer
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
`;

  content += newReturn;
  fs.writeFileSync(FILE_PATH, content, 'utf8');
  console.log("Success");
} else {
  console.error("Could not find start index");
  process.exit(1);
}