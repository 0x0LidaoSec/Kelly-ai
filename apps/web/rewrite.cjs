const fs = require('fs');

const file = 'src/components/KellyAI/KellyAIChat.jsx';
let content = fs.readFileSync(file, 'utf8');

// Fix utf-8 corruption
content = content.replace(/ðŸŽ¯/g, '🎯');
content = content.replace(/âš¡/g, '⚡');
content = content.replace(/âš–ï¸/g, '⚖️');
content = content.replace(/ðŸ”«/g, '🔫');
content = content.replace(/ðŸŒ±/g, '🌱');
content = content.replace(/ðŸ“ˆ/g, '📈');
content = content.replace(/ðŸ†/g, '🏆');
content = content.replace(/ðŸ‘‘/g, '👑');
content = content.replace(/DÃ©butant/g, 'Débutant');
content = content.replace(/IntermÃ©diaire/g, 'Intermédiaire');
content = content.replace(/AvancÃ©/g, 'Avancé');
content = content.replace(/CompÃ©titif/g, 'Compétitif');
content = content.replace(/SensibilitÃ©/g, 'Sensibilité');
content = content.replace(/VidÃ©o/g, 'Vidéo');
content = content.replace(/ðŸŽ®/g, '🎮');
content = content.replace(/ðŸŽ¬/g, '🎬');
content = content.replace(/idÃ©es/g, 'idées');
content = content.replace(/vidÃ©os/g, 'vidéos');
content = content.replace(/GÃ©nÃ©rer IdÃ©es/g, 'Générer Idées');
content = content.replace(/Ã /g, 'à');
content = content.replace(/Ã©/g, 'é');
content = content.replace(/rÃ©ponds/g, 'réponds');
content = content.replace(/ðŸ—‘ï¸/g, '🗑️');

const replacement = `
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderConfig = () => (
    <div className="space-y-6 px-1 py-2">
      <div className="text-center sm:text-left px-2 mb-4">
         <h2 className="text-base font-bold text-foreground">Configuration</h2>
         <p className="text-xs text-muted-foreground mt-1">Ton coach gaming professionnel 🎮</p>
      </div>

      <div className="space-y-4">
        {/* Plateforme & Jeu */}
        <div className="space-y-4 border-b border-border pb-4">
          <PlatformSelector selected={platform} onSelect={setPlatform} />
          <GameSelector platform={platform} selected={game} onSelect={setGame} />
        </div>

        {/* Mode IA */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1 mx-1">
            Mode IA
            <Sparkles className="w-3 h-3 text-muted-foreground" />
          </label>
          <Select value={aimode} onValueChange={setAimode}>
            <SelectTrigger className="bg-background border-border text-foreground hover:bg-muted/50 transition-colors w-full rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="coach">🎮 Coach & Sensibilité</SelectItem>
              <SelectItem value="youtube">🎬 Script Vidéo YouTube</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Style */}
        {aimode === 'coach' && (
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mx-1">
              Style
            </label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger className="bg-background border-border text-foreground hover:bg-muted/50 transition-colors w-full rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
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
            <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mx-1">
              Niveau
            </label>
            <Select value={level} onValueChange={setLevel}>
              <SelectTrigger className="bg-background border-border text-foreground hover:bg-muted/50 transition-colors w-full rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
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
              const q = \`Donne moi 3 à 5 idées de vidéos YouTube hyper virales pour \${game}, puis écris un script complet pour l'une d'entre elles.\`;
              setInput(q);
              if(window.innerWidth < 1024) setSidebarOpen(false);
            }}
            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white rounded-xl mt-4"
            size="sm"
          >
            🎬 Générer Idées YouTube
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
            🗑️ Effacer l'historique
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
      <aside className="hidden lg:flex flex-col w-[260px] bg-card border-r border-border shrink-0 z-20 shadow-[4px_0_24px_-10px_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-between p-3 border-b border-border/50">
          <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded-lg transition-colors text-sm font-semibold w-full text-left">
            <div className="bg-primary text-primary-foreground w-6 h-6 rounded flex items-center justify-center flex-shrink-0 shadow-sm">
              <Sparkles className="w-3 h-3" />
            </div>
            <span className="truncate">Nouveau Chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-3 relative">
           {renderConfig()}
        </div>

        <div className="p-3 border-t border-border bg-card">
          <button className="flex items-center gap-3 w-full p-2 hover:bg-muted rounded-lg transition-colors">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20">
              <span className="text-sm font-medium text-primary">U</span>
            </div>
            <div className="text-sm font-medium truncate">Utilisateur</div>
          </button>
        </div>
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
               <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded-lg transition-colors text-sm font-semibold flex-1 text-left">
                <div className="bg-primary text-primary-foreground w-6 h-6 rounded flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                </div>
                <span className="truncate">Nouveau Chat</span>
              </button>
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
        <header className="h-14 lg:h-0 flex items-center px-4 border-b border-border/50 lg:border-none shrink-0 sticky top-0 bg-background/80 backdrop-blur-md z-10 w-full justify-between">
          <div className="flex items-center lg:hidden">
            <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
            <div className="font-semibold text-sm">Kelly AI</div>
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
                  { icon: <Sparkles className="w-4 h-4" />, label: "Générer Idées YouTube", description: "Vidéos virales", prefix: "/youtube" },
                  { icon: <Sparkles className="w-4 h-4" />, label: "Sensibilité Android", description: "Trouve ta sensi Android", prefix: "/sensi android" },
                  { icon: <Sparkles className="w-4 h-4" />, label: "Sensibilité iPhone", description: "Trouve ta sensi iOS", prefix: "/sensi ios" },
              ]}
              headerTitle={null}
              headerSubtitle={
                messages.length === 0 ? (
                  <div className="mt-8 flex flex-col items-center justify-center text-center px-4 h-full w-full">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-primary/20">
                        <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3 tracking-tight">Comment puis-je t'aider ?</h1>
                    <p className="text-muted-foreground max-w-md mx-auto text-sm md:text-base leading-relaxed">
                      Pose-moi des questions sur tes réglages gaming, demande-moi d'analyser tes extraits, 
                      ou génère un script pour ta prochaine vidéo YouTube.
                    </p>
                  </div>
                ) : null
              }
            />
        </div>

`;

const startIdx = content.indexOf('  return (');
const endIdx = content.indexOf('      {/* Custom Alert Modal */}');

if (startIdx !== -1 && endIdx !== -1) {
  content = content.substring(0, startIdx) + replacement + content.substring(endIdx);
  fs.writeFileSync(file, content);
  console.log('Successfully rewritten the layout!');
} else {
  console.log('Could not find the bounds for replacement.');
}
