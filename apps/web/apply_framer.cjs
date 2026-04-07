const fs = require('fs');

let file = 'src/components/KellyAI/KellyAIChat.jsx';
let content = fs.readFileSync(file, 'utf8');

const variantsCode = `
const sidebarVariants = {
  open: {
    width: "15rem",
  },
  closed: {
    width: "3.5rem",
  },
};

const contentVariants = {
  open: { opacity: 1, display: "flex", filter: "blur(0px)" },
  closed: { opacity: 0, display: "none", filter: "blur(10px)" },
};
`;

if (!content.includes('sidebarVariants')) {
  // Add variants right after imports
  content = content.replace("import { AnimatedAIChat } from '../ui/animated-ai-chat';", 
    "import { AnimatedAIChat } from '../ui/animated-ai-chat';\n" + variantsCode);
}

const startSidebar = '{/* Sidebar - Configuration */}';
const endSidebar = '{/* Chat Area */}';
const newSidebar = `{/* Sidebar - Configuration */}
          <motion.div 
            className="shrink-0 flex flex-col gap-2 bg-background/40 backdrop-blur-md border border-secondary/20 rounded-xl overflow-hidden z-20"
            initial={showConfig ? "open" : "closed"}
            animate={showConfig ? "open" : "closed"}
            variants={sidebarVariants}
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
                        const q = \`Donne moi 3 à 5 idées de vidéos YouTube hyper virales pour \${game}, puis écris un script complet pour l'une d'entre elles.\`;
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

          `;
const idx1 = content.indexOf(startSidebar);
const idx2 = content.indexOf(endSidebar);
content = content.substring(0, idx1) + newSidebar + content.substring(idx2);

// Make sure framer-motion is imported in case it's not (though it is)

fs.writeFileSync(file, content, 'utf8');
console.log('Framer motion sidebar applied!');
