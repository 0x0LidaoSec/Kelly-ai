const fs = require('fs');

let file = 'src/components/KellyAI/KellyAIChat.jsx';
let text = fs.readFileSync(file, 'utf8');

let startIndex = text.indexOf('            {/* Chat Area */}');
let endIndex = text.indexOf('      {/* Bottom Gradient Fade */}');

if (startIndex === -1 || endIndex === -1) {
  console.log("Could not find delimiters!");
  process.exit(1);
}

const replacement = `            {/* Chat Area */}
            <div className="lg:col-span-3 space-y-4 flex flex-col">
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
              />
            </div>
          </div>
        </div>
      </div>

`;

const newText = text.substring(0, startIndex) + replacement + text.substring(endIndex);
fs.writeFileSync(file, newText, 'utf8');
console.log("Replaced successfully!");
