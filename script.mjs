const fs = require('fs');
const file = 'src/components/KellyAI/KellyAIChat.jsx';
let code = fs.readFileSync(file, 'utf8');

// Update imports
if (!code.includes('Search,')) {
    code = code.replace(/import \{ Send, Loader2, /g, \"import { Send, Loader2, Search, SquarePen, Image as ImageIcon, LayoutGrid, SearchCheck, Code, Folder, Compass, \");
}

// Add state for ChatGPT Sidebar
code = code.replace(/const \[showConfig, setShowConfig\] = useState\\(false\\);/g, \const [showConfig, setShowConfig] = useState(false);
  const [showMainSidebar, setShowMainSidebar] = useState(true);\);


// Define the ChatGPT sidebar component content
const chatgptSidebar = \
  const chatGptSidebarContent = (
    <div className=\\\"flex flex-col h-full bg-[#171717] text-gray-300 w-[260px] shrink-0 border-r border-[#212121]\\\">
      {/* Header Sidebar */}
      <div className=\\\"flex items-center justify-between p-3\\\">
        <Button onClick={() => setShowMainSidebar(false)} variant=\\\"ghost\\\" size=\\\"icon\\\" className=\\\"h-9 w-9 hover:bg-[#212121] text-gray-400 hover:text-white lg:hidden\\\">
          <X className=\\\"w-5 h-5\\\" />
        </Button>
        <Button onClick={() => setShowMainSidebar(!showMainSidebar)} variant=\\\"ghost\\\" size=\\\"icon\\\" className=\\\"h-9 w-9 hover:bg-[#212121] text-gray-400 hover:text-white hidden lg:flex\\\">
          <Menu className=\\\"w-5 h-5\\\" />
        </Button>
        <div className=\\\"flex gap-1\\\">
          <Button variant=\\\"ghost\\\" size=\\\"icon\\\" className=\\\"h-9 w-9 hover:bg-[#212121] text-gray-400 hover:text-white\\\">
            <Search className=\\\"w-5 h-5\\\" />
          </Button>
          <Button variant=\\\"ghost\\\" size=\\\"icon\\\" className=\\\"h-9 w-9 hover:bg-[#212121] text-gray-400 hover:text-white\\\">
            <SquarePen className=\\\"w-5 h-5\\\" />
          </Button>
        </div>
      </div>

      {/* Main Menu Sidebar */}
      <div className=\\\"flex-1 overflow-y-auto px-3 pb-3 flex flex-col gap-6 text-[14px] hide-scrollbar\\\">
        {/* Liens principaux */}
        <div className=\\\"flex flex-col gap-1\\\">
          <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md font-medium text-white\\\">
            <div className=\\\"w-6 h-6 bg-white rounded-full flex items-center justify-center\\\">
              <Sparkles className=\\\"w-4 h-4 text-black\\\" />
            </div>
            ChatGPT
          </a>
          <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md\\\"> <ImageIcon className=\\\"w-4 h-4\\\" /> Images</a>
          <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md\\\"> <LayoutGrid className=\\\"w-4 h-4\\\" /> Applications</a>
          <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md\\\"> <SearchCheck className=\\\"w-4 h-4\\\" /> Recherche approfondie</a>
          <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md\\\"> <Code className=\\\"w-4 h-4\\\" /> Codex</a>
          <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md\\\"> <Folder className=\\\"w-4 h-4\\\" /> Projets</a>
        </div>

        {/* Section GPT */}
        <div>
          <div className=\\\"text-xs text-gray-500 font-semibold px-2 mb-2\\\">GPT</div>
          <div className=\\\"flex flex-col gap-1\\\">
            <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md truncate\\\">
              <div className=\\\"w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-black text-xs font-bold shrink-0\\\">W</div> Wazzap API Copilote
            </a>
            <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md truncate\\\">
              <div className=\\\"w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-black text-xs font-bold shrink-0\\\">C</div> CTF Solver
            </a>
            <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md truncate\\\">
              <div className=\\\"w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center text-black text-xs font-bold shrink-0\\\">S</div> Sex GPT – SexEd for everyone
            </a>
            <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md\\\">
              <Compass className=\\\"w-4 h-4\\\" /> Explorer les GPT
            </a>
          </div>
        </div>

        {/* Section Récents */}
        <div>
          <div className=\\\"text-xs text-gray-500 font-semibold px-2 mb-2\\\">Récents</div>
          <div className=\\\"flex flex-col gap-1\\\">
            <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md truncate\\\">SentinelOne ou concurrent EDR</a>
            <a href=\\\"#\\\" className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md truncate\\\">Vite ngrok autorisation</a>
          </div>
        </div>
      </div>

      {/* Footer Sidebar */}
      <div className=\\\"p-3 flex flex-col gap-1 border-t border-gray-800 text-[14px]\\\">
        <button className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md text-left\\\">
          <Sparkles className=\\\"w-4 h-4 rounded-full border border-gray-400 p-[1px]\\\" />
          <div className=\\\"flex flex-col\\\">
            <span className=\\\"font-medium text-gray-200\\\">Profiter de l'offre</span>
            <span className=\\\"text-xs text-gray-400\\\">Plus d'outils</span>
          </div>
        </button>
        <button className=\\\"flex items-center gap-3 p-2 hover:bg-[#212121] rounded-md w-full text-left\\\">
          <img src=\\\"https://api.dicebear.com/7.x/initials/svg?seed=GA\\\" alt=\\\"Avatar\\\" className=\\\"w-7 h-7 rounded-sm bg-gray-600\\\" />
          <div className=\\\"flex flex-col flex-1 truncate\\\">
            <span className=\\\"font-medium text-gray-200\\\">Ghislain Agao</span>
            <span className=\\\"text-xs text-gray-400\\\">Compte personnel</span>
          </div>
        </button>
      </div>
    </div>
  );
\;

// Replace the return block structure
let regex = /return \\(\\s*<div className=\\\"min-h-screen bg-background text-foreground relative overflow-hidden\\\">/g;

const rewriteReturn = chatgptSidebar + \
  return (
    <div className=\\\"h-[100dvh] w-full flex overflow-hidden bg-[#212121]\\\">
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {!showMainSidebar && (
           <>
            {/* Desktop Menu Open Button (when sidebar is closed) */}
            <div className=\\\"hidden lg:flex fixed top-4 left-4 z-50\\\">
                <Button onClick={() => setShowMainSidebar(true)} variant=\\\"ghost\\\" size=\\\"icon\\\" className=\\\"h-9 w-9 bg-background/50 hover:bg-[#2f2f2f] text-gray-400 hover:text-white\\\">
                  <Menu className=\\\"w-5 h-5\\\" />
                </Button>
            </div>
           </>
        )}

        {showMainSidebar && (
          <>
            {/* Mobile Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMainSidebar(false)}
              className=\\\"fixed inset-0 bg-black/60 z-40 lg:hidden\\\"
            />
            {/* The Sidebar Itself */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className=\\\"fixed inset-y-0 left-0 z-50 lg:static lg:h-full lg:z-auto\\\"
            >
              {chatGptSidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area (Original KellyIA) */}
      <div className=\\\"flex-1 relative min-w-0 bg-background text-foreground overflow-hidden\\\">
        <div className=\\\"absolute inset-0 z-0\\\">
          <img 
            src=\\\"https://images.unsplash.com/photo-1585065839901-0685055d8b57\\\" 
            alt=\\\"Gaming setup\\\"
            className=\\\"w-full h-full object-cover\\\"
          />
          <div className=\\\"absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/95 via-[#0a0a0a]/90 to-[#0a0a0a]/95\\\"></div>
        </div>

        {/* Header mobile top bar for main content */}
        <div className=\\\"relative z-20 flex lg:hidden items-center p-3 border-b border-secondary/20 bg-background/50 backdrop-blur-md\\\">
            <Button onClick={() => setShowMainSidebar(true)} variant=\\\"ghost\\\" size=\\\"icon\\\" className=\\\"text-secondary mr-2\\\">
                <Menu className=\\\"w-6 h-6\\\" />
            </Button>
            <span className=\\\"font-bold text-gray-200\\\">ChatGPT <span className=\\\"text-gray-500 font-normal text-sm\\\">1.5</span></span>
            <Button variant=\\\"ghost\\\" size=\\\"icon\\\" className=\\\"ml-auto text-secondary\\\">
                <SquarePen className=\\\"w-5 h-5\\\" />
            </Button>
        </div>

        {/* Existing Particles */}
        <div className=\\\"absolute inset-0 z-0 overflow-hidden\\\">
\;

// We also need to end the return correctly: remove the original min-h-screen div and wrap it properly.
// Actually since we just replaced the top div, the closing </div> at the end of the file corresponds to it.

// Remove the eturn (...) min-h-screen line:
code = code.replace(regex, rewriteReturn);

// Clean up duplicate min-h-screen if it matched wrong... wait

fs.writeFileSync(file, code);
