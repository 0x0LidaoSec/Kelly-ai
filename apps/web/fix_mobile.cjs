const fs = require('fs');

let file = 'src/components/KellyAI/KellyAIChat.jsx';
let content = fs.readFileSync(file, 'utf8');

// Include Settings2, ChevronDown, Menu from lucide-react if missing
if (!content.includes('Settings2')) {
  content = content.replace("import { Send, Loader2, Sparkles, ArrowLeft, AlertTriangle, Check, X } from 'lucide-react';", 
    "import { Send, Loader2, Sparkles, ArrowLeft, AlertTriangle, Check, X, Settings2 } from 'lucide-react';");
}

// Add state variable
if (!content.includes('const [showConfig, setShowConfig]')) {
  let varAnchor = 'const messagesEndRef = useRef(null);';
  content = content.replace(varAnchor, varAnchor + '\n  const [showConfig, setShowConfig] = useState(false);');
}

// Replace Sidebar structure
const startSidebar = '{/* Sidebar - Configuration */}';
const endSidebar = '{/* Chat Area */}';
const newSidebar = `{/* Sidebar - Configuration */}
          <div className="w-full lg:w-80 shrink-0 flex flex-col gap-2">
            
            {/* Header with Back Button and Mobile Toggle */}
            <div className="flex items-center justify-between pt-1 px-1">
              <Button
                onClick={() => navigate('/')}
                variant="ghost"
                size="sm"
                className="text-secondary hover:bg-secondary/20 -ml-2"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                className="lg:hidden border-secondary/30 bg-background/50 text-foreground shadow-lg shadow-black/50"
                onClick={() => setShowConfig(!showConfig)}
              >
                <Settings2 className="w-4 h-4 mr-2 text-secondary" />
                {showConfig ? 'Fermer Config' : 'Configuration'}
              </Button>
            </div>

            <div className={\`\${showConfig ? 'flex' : 'hidden'} lg:flex flex-col gap-4 overflow-y-auto hide-scrollbar pb-2 pr-1 md:pr-2 lg:h-full lg:max-h-none max-h-[50vh]\`}>
              <Card className="bg-background/60 border-secondary/30 backdrop-blur-sm shadow-xl shrink-0">
                <CardHeader className="py-4">
                  <CardTitle className="text-base text-secondary">Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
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

                  {/* Style (caché si YouTube) */}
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
                        const q = \`Donne moi 3 à 5 idées de vidéos YouTube hyper virales pour \${game}, puis écris un script complet pour l'une d'entre elles.\`;
                        setInput(q);
                        setShowConfig(false); // auto-close on mobile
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
            </div>
          </div>

          `;
const idx1 = content.indexOf(startSidebar);
const idx2 = content.indexOf(endSidebar);
content = content.substring(0, idx1) + newSidebar + content.substring(idx2);

fs.writeFileSync(file, content, 'utf8');
console.log('Mobile layout configured successfully');