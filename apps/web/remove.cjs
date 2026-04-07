const fs = require('fs');
let c = fs.readFileSync('src/components/KellyAI/KellyAIChat.jsx', 'utf8');

const s1 = `        <div className="flex items-center justify-between p-3 border-b border-border/50">
          <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded-lg transition-colors text-sm font-semibold w-full text-left">
            <div className="bg-primary text-primary-foreground w-6 h-6 rounded flex items-center justify-center flex-shrink-0 shadow-sm">
              <Sparkles className="w-3 h-3" />
            </div>
            <span className="truncate">Nouveau Chat</span>
          </button>
        </div>`;

const s2 = `        <div className="p-3 border-t border-border bg-card">
          <button className="flex items-center gap-3 w-full p-2 hover:bg-muted rounded-lg transition-colors">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20">
              <span className="text-sm font-medium text-primary">U</span>
            </div>
            <div className="text-sm font-medium truncate">Utilisateur</div>
          </button>
        </div>`;

const s3 = `             <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded-lg transition-colors text-sm font-semibold flex-1 text-left">
                <div className="bg-primary text-primary-foreground w-6 h-6 rounded flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                </div>
                <span className="truncate">Nouveau Chat</span>
              </button>`;

c = c.replace(s1, '');
c = c.replace(s2, '');
c = c.replace(s3, `             <div className="flex-1"></div>`);

fs.writeFileSync('src/components/KellyAI/KellyAIChat.jsx', c);
