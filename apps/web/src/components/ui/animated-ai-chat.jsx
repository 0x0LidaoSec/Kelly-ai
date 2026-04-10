import React, { useEffect, useRef, useCallback, useState, useTransition } from "react";
import { cn } from "../../lib/utils";
import {
    ImageIcon,
    FileUp,
    Figma,
    MonitorIcon,
    CircleUserRound,
    ArrowUpIcon,
    Paperclip,
    PlusIcon,
    SendIcon,
    XIcon,
    LoaderIcon,
    Sparkles,
    Command,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function useAutoResizeTextarea({
    minHeight,
    maxHeight,
}) {
    const textareaRef = useRef(null);

    const adjustHeight = useCallback(
        (reset) => {
            const textarea = textareaRef.current;
            if (!textarea) return;

            if (reset) {
                textarea.style.height = `${minHeight}px`;
                return;
            }

            textarea.style.height = `${minHeight}px`;
            const newHeight = Math.max(
                minHeight,
                Math.min(
                    textarea.scrollHeight,
                    maxHeight ?? Number.POSITIVE_INFINITY
                )
            );

            textarea.style.height = `${newHeight}px`;
        },
        [minHeight, maxHeight]
    );

    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = `${minHeight}px`;
        }
    }, [minHeight]);

    useEffect(() => {
        const handleResize = () => adjustHeight();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [adjustHeight]);

    return { textareaRef, adjustHeight };
}

const Textarea = React.forwardRef(
  ({ className, containerClassName, showRing = true, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    
    return (
      <div className={cn(
        "relative",
        containerClassName
      )}>
        <textarea
          className={cn(
            "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
            "transition-all duration-200 ease-in-out",
            "placeholder:text-muted-foreground",
            "disabled:cursor-not-allowed disabled:opacity-50",
            showRing ? "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0" : "",
            className
          )}
          ref={ref}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        
        {showRing && isFocused && (
          <motion.span 
            className="absolute inset-0 rounded-md pointer-events-none ring-2 ring-offset-0 ring-violet-500/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}

        {props.onChange && (
          <div 
            className="absolute bottom-2 right-2 opacity-0 w-2 h-2 bg-violet-500 rounded-full"
            style={{
              animation: 'none',
            }}
            id="textarea-ripple"
          />
        )}
      </div>
    )
  }
)
Textarea.displayName = "Textarea";

export function AnimatedAIChat({ 
    value, 
    setValue, 
    isTyping, 
    handleSendMessage, 
    messages = [], 
    commands = [], 
    placeholder = "Pose-moi toutes sortes de questions sur le gaming...",
    headerTitle = "Kelly AI",
    headerSubtitle = "Ton coach gaming professionnel | Sensibilite optimale en quelques secondes",
    isFixedInput = false,
    sidebarWidth = 0
}) {
    const [activeSuggestion, setActiveSuggestion] = useState(-1);
    const [showCommandPalette, setShowCommandPalette] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const { textareaRef, adjustHeight } = useAutoResizeTextarea({
        minHeight: 60,
        maxHeight: 200,
    });
    const [inputFocused, setInputFocused] = useState(false);
    const commandPaletteRef = useRef(null);
    const messagesEndRef = useRef(null);

    // Scroll automatically
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    useEffect(() => {
        if (value.startsWith('/') && !value.includes(' ')) {
            setShowCommandPalette(true);
            
            const matchingSuggestionIndex = commands.findIndex(
                (cmd) => cmd.prefix.startsWith(value)
            );
            
            if (matchingSuggestionIndex >= 0) {
                setActiveSuggestion(matchingSuggestionIndex);
            } else {
                setActiveSuggestion(-1);
            }
        } else {
            setShowCommandPalette(false);
        }
    }, [value, commands]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            const target = event.target;
            const commandButton = document.querySelector('[data-command-button]');
            
            if (commandPaletteRef.current && 
                !commandPaletteRef.current.contains(target) && 
                !commandButton?.contains(target)) {
                setShowCommandPalette(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleKeyDown = (e) => {
        if (showCommandPalette) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveSuggestion(prev => 
                    prev < commands.length - 1 ? prev + 1 : 0
                );
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveSuggestion(prev => 
                    prev > 0 ? prev - 1 : commands.length - 1
                );
            } else if (e.key === 'Tab' || e.key === 'Enter') {
                e.preventDefault();
                if (activeSuggestion >= 0) {
                    const selectedCommand = commands[activeSuggestion];
                    setValue(selectedCommand.prefix + ' ');
                    setShowCommandPalette(false);
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                setShowCommandPalette(false);
            }
        } else if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (value.trim()) {
                handleSendMessage();
                setValue("");
                adjustHeight(true);
            }
        }
    };
    
    const selectCommandSuggestion = (index) => {
        const selectedCommand = commands[index];
        setValue(selectedCommand.prefix + ' ');
        setShowCommandPalette(false);
        textareaRef.current?.focus();
    };

    return (
        <div className="flex flex-col w-full h-full flex-1 relative overflow-hidden bg-transparent">
            {/* Background effects */}
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none rounded-xl">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full mix-blend-normal filter blur-[128px] animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full mix-blend-normal filter blur-[128px] animate-pulse delay-700" />
            </div>

            <div className={cn("w-full h-full flex flex-col relative z-10 px-2 lg:px-4 space-y-2", isFixedInput && "pb-0")}>
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto space-y-4 pt-2 pb-4 pr-2 custom-scrollbar flex flex-col">
                    <AnimatePresence>
                        {messages.length === 0 ? (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="m-auto text-center space-y-4 flex flex-col items-center justify-center p-6 h-full"
                            >
                                <Sparkles className="w-12 h-12 text-secondary/50 glow-red-text mb-2" />
                                {headerTitle}
                                {headerSubtitle}
                            </motion.div>
                        ) : (
                            messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={cn(
                                        "flex w-full",
                                        msg.role === 'user' ? "justify-end" : "justify-start"
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "w-fit max-w-[85%] px-4 py-3 rounded-2xl shadow-lg relative group",
                                            msg.role === 'user'
                                                ? "bg-secondary text-white rounded-br-sm shadow-red-500/20"
                                                : "bg-white/[0.05] border border-white/10 text-white/90 rounded-bl-sm backdrop-blur-md"
                                        )}
                                    >
                                        {msg.role === 'user' ? (
                                            <p className="text-sm md:text-base whitespace-pre-wrap leading-relaxed">
                                                {msg.content}
                                            </p>
                                        ) : (
                                            <div className="text-sm md:text-base leading-relaxed space-y-2 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5 [&_li>p]:mb-0 [&_li]:mt-1">
                                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                    {msg.content.replace(/\n{3,}/g, '\n\n')}
                                                </ReactMarkdown>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))
                        )}
                        {messagesEndRef && <div ref={messagesEndRef} className="h-4" />}
                    </AnimatePresence>
                </div>

                {/* Input Area */}
                <motion.div 
                    className={cn(
                        "relative backdrop-blur-2xl bg-white/[0.02] rounded-2xl border border-white/[0.05] shadow-2xl shrink-0 mt-auto mx-1 lg:mx-0 mb-2",
                        isFixedInput && "fixed bottom-4 left-2 right-2 lg:bottom-4 lg:left-auto lg:right-4 mx-0 mb-0 z-40 bg-background/95 border border-white/10 rounded-xl shadow-2xl max-w-full"
                    )}
                    style={isFixedInput && window.innerWidth >= 1024 ? {left: `${sidebarWidth + 16}px`} : {}}
                    initial={{ scale: 0.98 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    <AnimatePresence>
                        {showCommandPalette && commands.length > 0 && (
                            <motion.div 
                                ref={commandPaletteRef}
                                className="absolute left-4 right-4 bottom-full mb-2 backdrop-blur-xl bg-black/90 rounded-lg z-50 shadow-lg border border-white/10 overflow-hidden"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                transition={{ duration: 0.15 }}
                            >
                                <div className="py-1 bg-black/95">
                                    {commands.map((suggestion, index) => (
                                        <motion.div
                                            key={suggestion.prefix}
                                            className={cn(
                                                "flex items-center gap-2 px-3 py-2 text-xs transition-colors cursor-pointer",
                                                activeSuggestion === index 
                                                    ? "bg-white/10 text-white" 
                                                    : "text-white/70 hover:bg-white/5"
                                            )}
                                            onClick={() => selectCommandSuggestion(index)}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: index * 0.03 }}
                                        >
                                            <div className="w-5 h-5 flex items-center justify-center text-white/60">
                                                {suggestion.icon}
                                            </div>
                                            <div className="font-medium">{suggestion.label}</div>
                                            <div className="text-white/40 text-xs ml-1">
                                                {suggestion.prefix}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="p-2 sm:p-3 relative z-20 bg-gradient-to-t from-background/80 to-transparent">
                        <Textarea
                            ref={textareaRef}
                            value={value}
                            onChange={(e) => {
                                setValue(e.target.value);
                                adjustHeight();
                            }}
                            onKeyDown={handleKeyDown}
                            onFocus={() => setInputFocused(true)}
                            onBlur={() => setInputFocused(false)}
                            placeholder={isTyping ? "Kelly réfléchit..." : placeholder}
                            containerClassName="w-full"
                            className={cn(
                                "w-full pl-2 pr-10 sm:pl-3 sm:pr-12 lg:pr-24 py-2 sm:py-3",
                                "resize-none",
                                "bg-transparent",
                                "border-none",
                                "text-white/90 text-sm md:text-base",
                                "focus:outline-none",
                                "placeholder:text-white/30",
                                "min-h-[50px] sm:min-h-[60px]"
                            )}
                            style={{ overflow: "hidden" }}
                            showRing={false}
                            disabled={isTyping}
                        />
                        
                        <div className="absolute right-2 bottom-2 sm:right-3 sm:bottom-3 flex items-center gap-2">
                            {commands.length > 0 && <motion.button
                                type="button"
                                data-command-button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowCommandPalette(prev => !prev);
                                }}
                                whileTap={{ scale: 0.94 }}
                                className={cn(
                                    "p-2 text-white/40 hover:text-white/90 rounded-lg transition-colors relative group hidden sm:flex",
                                    showCommandPalette && "bg-white/10 text-white/90"
                                )}
                            >
                                <Command className="w-4 h-4" />
                            </motion.button>}
                            
                            <motion.button
                                type="button"
                                onClick={() => {
                                    if(value.trim() && !isTyping){
                                        handleSendMessage();
                                        setValue("");
                                        adjustHeight(true);
                                    }
                                }}
                                whileHover={value.trim() && !isTyping ? { scale: 1.05 } : {}}
                                whileTap={value.trim() && !isTyping ? { scale: 0.95 } : {}}
                                disabled={isTyping || !value.trim()}
                                className={cn(
                                    "p-2.5 sm:px-4 sm:py-2 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2",
                                    value.trim() && !isTyping
                                        ? "bg-secondary text-white shadow-lg shadow-red-500/25"
                                        : "bg-white/[0.05] text-white/30"
                                )}
                            >
                                {isTyping ? (
                                    <LoaderIcon className="w-4 h-4 sm:w-5 sm:h-5 animate-[spin_2s_linear_infinite]" />
                                ) : (
                                    <SendIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                                )}
                                <span className="hidden sm:block font-semibold">Envoyer</span>
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Glowing background following cursor - stays behind everything */}
            {inputFocused && (
                <motion.div 
                    className="fixed w-[30rem] h-[30rem] md:w-[50rem] md:h-[50rem] rounded-full pointer-events-none -z-50 opacity-[0.015] bg-gradient-to-r from-red-500 via-secondary to-pink-600 blur-[96px]"
                    animate={{
                        x: mousePosition.x - (window.innerWidth < 768 ? 240 : 400),
                        y: mousePosition.y - (window.innerWidth < 768 ? 240 : 400),
                    }}
                    transition={{
                        type: "spring",
                        damping: 30,
                        stiffness: 100,
                        mass: 0.5,
                    }}
                />
            )}
        </div>
    );
}
