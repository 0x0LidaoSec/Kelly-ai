const fs = require('fs');
let c = fs.readFileSync('src/components/KellyAI/KellyAIChat.jsx', 'utf8');

const returnRegex = /return \(\s*<div className="min-h-screen.*?>/;

const replacement = `  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background text-foreground font-sans overflow-hidden w-full">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border shrink-0">
        <div className="flex items-center justify-between p-3">
          <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded-md transition-colors text-sm font-medium w-full text-left">
            <div className="bg-primary/20 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-3 h-3 text-primary" />
            </div>
            Nouveau Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-3">
          <div className="mb-6">
            <div className="text-xs font-semibold text-muted-foreground mb-2 px-2">Récents</div>
            <button className="w-full text-left px-2 py-2 text-sm text-foreground/80 hover:bg-muted rounded-md truncate transition-colors">
              Config. Warzone
            </button>
            <button className="w-full text-left px-2 py-2 text-sm text-foreground/80 hover:bg-muted rounded-md truncate transition-colors">
              Astuces APEX
            </button>
          </div>
          <div className="mb-6">
            <div className="text-xs font-semibold text-muted-foreground mb-2 px-2">30 derniers jours</div>
            <button className="w-full text-left px-2 py-2 text-sm text-foreground/80 hover:bg-muted rounded-md truncate transition-colors">
              Settings Fortnite
            </button>
          </div>
        </div>

        <div className="p-3 border-t border-border">
          <button className="flex items-center gap-3 w-full p-2 hover:bg-muted rounded-md transition-colors">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-primary">U</span>
            </div>
            <div className="text-sm font-medium truncate">Utilisateur</div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative min-w-0">
        {/* Mobile Header */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-10 flex items-center justify-between p-3 bg-background border-b border-border">
          <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-muted-foreground hover:text-foreground">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div className="font-medium text-sm">Nouveau Chat</div>
          <button className="p-2 -mr-2 text-muted-foreground hover:text-foreground">
             <Sparkles className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] bg-card border-r border-border flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between p-4">
                <button 
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2 p-2 -ml-2 text-muted-foreground hover:text-foreground"
                >
                   <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center px-4 pb-2">
                  <button className="flex items-center gap-2 px-2 py-2 hover:bg-muted rounded-md transition-colors text-sm font-medium w-full text-left">
                      <div className="bg-primary/20 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-3 h-3 text-primary" />
                      </div>
                      Nouveau Chat
                  </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 pt-2">
                <div className="mb-6">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 px-2">Récents</div>
                  <button className="w-full text-left px-2 py-3 text-sm text-foreground/80 hover:bg-muted rounded-md truncate transition-colors">
                    Config. Warzone
                  </button>
                  <button className="w-full text-left px-2 py-3 text-sm text-foreground/80 hover:bg-muted rounded-md truncate transition-colors">
                    Astuces APEX
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Mobile Backdrop */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
            />
          )}
        </AnimatePresence>

        <div className="flex-1 w-full overflow-y-auto no-scrollbar md:pt-0 pt-14 relative bg-background">`;

if (returnRegex.test(c)) {
  c = c.replace(returnRegex, replacement);

  const lastDivIndex = c.lastIndexOf('</div>\n  );\n}');
  if (lastDivIndex !== -1) {
    c = c.slice(0, lastDivIndex) + '        </div>\n      </main>\n    </div>\n  );\n}';
  }

  fs.writeFileSync('src/components/KellyAI/KellyAIChat.jsx', c);
  console.log('Layout replaced successfully!');
} else {
  console.log('Regex failed to match return block. File unchanged.');
}