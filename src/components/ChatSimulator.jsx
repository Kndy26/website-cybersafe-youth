import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import getChatScripts from '../data/chatScripts';
import WarningModal from './WarningModal';

/* ---- Discord Clone Avatars ---- */
const StrangerAvatar = () => (
  <div className="w-10 h-10 rounded-[100%] overflow-hidden flex-shrink-0 cursor-pointer">
    <img src="https://api.dicebear.com/7.x/bottts/svg?seed=OrangAsing&backgroundColor=5865f2" alt="avatar" className="w-full h-full object-cover rounded-full" />
  </div>
);

const UserAvatar = () => (
  <div className="w-[32px] h-[32px] rounded-full overflow-hidden flex-shrink-0 bg-[#23a559]">
    <img src="https://api.dicebear.com/7.x/identicon/svg?seed=User&backgroundColor=23a559" alt="avatar" className="w-full h-full object-cover" />
  </div>
);

const UserAvatarMsg = () => (
  <div className="w-10 h-10 rounded-[100%] overflow-hidden flex-shrink-0 bg-[#23a559] cursor-pointer">
    <img src="https://api.dicebear.com/7.x/identicon/svg?seed=User&backgroundColor=23a559" alt="avatar" className="w-full h-full object-cover" />
  </div>
);

/* ---- Utility: Format time HH:MM ---- */
const formatTime = () => {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
};

/* ---- Typing indicator ---- */
const TypingIndicator = () => (
  <div className="flex px-4 py-2 hover:bg-[#2e3035] transition-colors mt-2">
    <StrangerAvatar />
    <div className="ml-4 flex flex-col justify-center">
      <h3 className="text-[#dbdee1] font-medium text-[15px] flex items-baseline gap-2 leading-none">
        OrangAsing_404
      </h3>
      <div className="flex items-center gap-1 mt-1.5 h-4">
        <div className="w-1.5 h-1.5 bg-[#dbdee1]/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-1.5 h-1.5 bg-[#dbdee1]/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-1.5 h-1.5 bg-[#dbdee1]/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  </div>
);

/* ---- Single chat message (Discord style) ---- */
function ChatMessage({ message, isUser, time, hideHeader }) {
  const isImage = typeof message === 'object' && message.type === 'image';
  const textContent = isImage ? message.text : message;

  if (hideHeader) {
    return (
      <div className="flex gap-4 px-4 py-0.5 hover:bg-[#2e3035] transition-colors group">
        <div className="w-10 flex-shrink-0 relative">
          <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <span className="text-[10px] text-[#949ba4] font-medium">{time}</span>
          </span>
        </div>
        <div className="flex-1 min-w-0">
          {isImage ? (
            <div className="flex flex-col gap-2 mt-1 mb-1">
              {textContent && (
                <p className="text-[#dbdee1] text-[15px] leading-[1.375rem] break-words pr-4">
                  {textContent}
                </p>
              )}
              <img src={message.url} alt="chat attachment" className="rounded-lg max-w-sm w-64 object-cover cursor-pointer" />
            </div>
          ) : (
            <p className="text-[#dbdee1] text-[15px] leading-[1.375rem] break-words pr-4">
              {textContent}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4 px-4 py-0.5 hover:bg-[#2e3035] transition-colors group mt-[1.0625rem]">
      <div className="mt-0.5 flex-shrink-0">
        {isUser ? <UserAvatarMsg /> : <StrangerAvatar />}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-[#dbdee1] font-medium text-[16px] flex items-baseline gap-2 leading-tight mb-1">
          <span className="hover:underline cursor-pointer">
            {isUser ? "Kamu" : "OrangAsing_404"}
          </span>
          <span className="text-[#949ba4] text-[12px] font-medium ml-1">Today at {time || '10:00 AM'}</span>
        </h3>
        {isImage ? (
          <div className="flex flex-col gap-2 mt-1 mb-1">
            {textContent && (
              <p className="text-[#dbdee1] text-[15px] leading-[1.375rem] break-words pr-4">
                {textContent}
              </p>
            )}
            <img src={message.url} alt="chat attachment" className="rounded-lg max-w-sm w-64 object-cover cursor-pointer" />
          </div>
        ) : (
          <p className="text-[#dbdee1] text-[15px] leading-[1.375rem] break-words pr-4">
            {textContent}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ChatSimulator({ onComplete, preTestAnswers }) {
  const userAge = preTestAnswers?.age || 14;
  const chatScripts = useMemo(() => getChatScripts(userAge), [userAge]);
  const [currentScenario, setCurrentScenario] = useState(0);
  const [chatHistory, setChatHistory] = useState([]);
  const [showingStrangerMsgs, setShowingStrangerMsgs] = useState(false);
  const [strangerMsgIndex, setStrangerMsgIndex] = useState(0);
  const [showOptions, setShowOptions] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [warningModal, setWarningModal] = useState(null);
  const [results, setResults] = useState([]);
  
  // New states for reactions
  const [reactionQueue, setReactionQueue] = useState([]);
  const [isShowingReaction, setIsShowingReaction] = useState(false);
  const [reactionIndex, setReactionIndex] = useState(0);
  const [pendingOptionProcess, setPendingOptionProcess] = useState(null);
  
  const [isFinished, setIsFinished] = useState(false);
  
  const scrollContainerRef = useRef(null);

  const scenario = chatScripts[currentScenario];

  const scrollToBottom = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping, showOptions, scrollToBottom]);

  useEffect(() => {
    if (!scenario) return;
    setShowingStrangerMsgs(true);
    setStrangerMsgIndex(0);
    setShowOptions(false);
    setIsTyping(true);
  }, [currentScenario, scenario]);

  useEffect(() => {
    if (!showingStrangerMsgs || !scenario) return;
    const msgs = scenario.strangerMessages;
    if (strangerMsgIndex >= msgs.length) {
      setShowingStrangerMsgs(false);
      setIsTyping(false);
      setShowOptions(true);
      return;
    }
    const delay = strangerMsgIndex === 0 ? 1200 : 1500;
    const typingTimer = setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        { text: msgs[strangerMsgIndex], isUser: false, time: formatTime() }
      ]);
      setStrangerMsgIndex((prev) => prev + 1);
      if (strangerMsgIndex + 1 < msgs.length) {
        setIsTyping(true);
      }
    }, delay);
    return () => clearTimeout(typingTimer);
  }, [showingStrangerMsgs, strangerMsgIndex, scenario]);

  // Effect for Processing Stranger Reactions
  useEffect(() => {
    if (!isShowingReaction || reactionQueue.length === 0) return;
    
    if (reactionIndex >= reactionQueue.length) {
      setIsShowingReaction(false);
      setIsTyping(false);
      if (pendingOptionProcess) {
        processOptionResult(pendingOptionProcess);
        setPendingOptionProcess(null);
      }
      return;
    }

    const delay = 1500;
    const typingTimer = setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        { text: reactionQueue[reactionIndex], isUser: false, time: formatTime() }
      ]);
      setReactionIndex((prev) => prev + 1);
      if (reactionIndex + 1 < reactionQueue.length) {
        setIsTyping(true);
      }
    }, delay);

    return () => clearTimeout(typingTimer);
  }, [isShowingReaction, reactionIndex, reactionQueue, pendingOptionProcess]);

  const handleOptionSelect = (option) => {
    setChatHistory((prev) => [...prev, { text: option.label, isUser: true, time: formatTime() }]);
    setShowOptions(false);

    const result = {
      scenarioId: scenario.id,
      phase: scenario.phase,
      choseSafe: option.isSafe,
      chosenLabel: option.label
    };
    setResults((prev) => [...prev, result]);

    if (option.strangerResponse && option.strangerResponse.length > 0) {
      setReactionQueue(option.strangerResponse);
      setReactionIndex(0);
      setIsShowingReaction(true);
      setIsTyping(true);
      setPendingOptionProcess(option);
    } else {
      processOptionResult(option);
    }
  };

  const processOptionResult = (option) => {
    if (!option.isSafe) {
      setTimeout(() => {
        setWarningModal({ tactic: option.tactic, feedback: option.feedback });
      }, 500);
    } else {
      proceedToNext();
    }
  };

  const proceedToNext = () => {
    if (currentScenario + 1 < chatScripts.length) {
      setChatHistory((prev) => [
        ...prev,
        { text: `Skenario ${currentScenario + 2}: ${chatScripts[currentScenario + 1].phase}`, isSeparator: true }
      ]);
      setCurrentScenario((prev) => prev + 1);
    } else {
      setTimeout(() => {
        setChatHistory((prev) => [
          ...prev,
          { text: "SIMULASI SELESAI", isSeparator: true }
        ]);
        setIsFinished(true);
      }, 600);
    }
  };

  const handleWarningDismiss = () => {
    setWarningModal(null);
    proceedToNext();
  };

  return (
    <div className="h-screen w-full flex overflow-hidden text-sm font-sans selection:bg-[#5865f2] selection:text-white">
      
      {/* ===== Left Column 1 (Server List) ===== */}
      <div className="w-[72px] bg-[#1e1f22] flex-shrink-0 flex flex-col items-center p-3 space-y-3 z-20">
        <div className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#5865f2] flex items-center justify-center text-white cursor-pointer transition-all">
          <span className="text-2xl">🎮</span>
        </div>
        <div className="w-8 h-[2px] bg-[#35363c] rounded-full mx-auto my-1 flex-shrink-0" />
        <div className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#323339] hover:bg-[#5865f2] flex items-center justify-center text-[#dbdee1] hover:text-white cursor-pointer transition-all">
          <span className="font-bold">CS</span>
        </div>
        <div className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#323339] hover:bg-[#5865f2] flex items-center justify-center text-[#dbdee1] hover:text-white cursor-pointer transition-all">
          <span className="font-bold">Val</span>
        </div>
      </div>

      {/* ===== Left Column 2 (DM List) ===== */}
      <div className="w-60 bg-[#2b2d31] flex-shrink-0 flex flex-col z-10 border-r border-[#1f2023]/30 hidden md:flex">
        {/* Search Bar Area */}
        <div className="h-12 border-b border-[#1f2023] flex items-center px-2.5 shadow-sm shrink-0">
          <button className="w-full h-7 bg-[#1e1f22] rounded text-left px-2 text-[#949ba4] text-[13px] font-medium leading-[28px] flex items-center">
            Find or start a conversation
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto pt-2 px-2 custom-scrollbar">
           <div className="flex items-center gap-3 px-2 py-2 mb-0.5 rounded text-[#dbdee1] hover:bg-[#35373c] cursor-pointer group">
             <div className="w-8 h-8 flex items-center justify-center text-xl text-[#949ba4] group-hover:text-[#dbdee1]">🧑‍🤝‍🧑</div>
             <span className="font-medium text-[15px]">Friends</span>
           </div>
           
           <div className="flex items-center justify-between text-[#949ba4] pt-[18px] pb-1 hover:text-[#dbdee1] cursor-pointer px-2">
             <span className="text-[11px] font-bold uppercase tracking-wider">Direct Messages</span>
             <span className="text-lg leading-none">+</span>
           </div>

           <div className="flex items-center gap-3 px-2 py-1.5 mt-0.5 bg-[#3f4147] rounded text-white cursor-pointer group">
             <div className="relative">
               <img src="https://api.dicebear.com/7.x/bottts/svg?seed=OrangAsing&backgroundColor=5865f2" alt="avatar" className="w-[32px] h-[32px] rounded-full object-cover" />
               <div className="absolute -bottom-0.5 -right-0.5 w-[14px] h-[14px] bg-[#3f4147] rounded-full flex items-center justify-center">
                 <div className="w-2.5 h-2.5 bg-[#23a559] rounded-full" />
               </div>
             </div>
             <div className="flex flex-col overflow-hidden">
               <span className="font-medium opacity-90 group-hover:opacity-100 truncate text-[15px] leading-tight">OrangAsing_404</span>
               <span className="text-[12px] text-[#949ba4] truncate font-medium">Playing Roblox</span>
             </div>
           </div>
           
           <div className="flex items-center gap-3 px-2 py-1.5 mt-0.5 rounded text-[#949ba4] hover:bg-[#35373c] hover:text-[#dbdee1] cursor-pointer group">
             <div className="w-[32px] h-[32px] rounded-full bg-[#1e1f22] flex items-center justify-center">
               C
             </div>
             <span className="font-medium opacity-90 group-hover:opacity-100 truncate text-[15px] leading-tight">Cecep Gaming</span>
           </div>
        </div>

        {/* User Profile Footer */}
        <div className="h-[52px] bg-[#393a41] shrink-0 flex items-center px-1.5 gap-1 border-t border-[#1f2023]/30">
           <div className="flex items-center gap-2 p-1 hover:bg-[#404249] cursor-pointer rounded-md flex-1 min-w-0 mr-1 transiton-colors">
             <div className="relative">
               <UserAvatar />
               <div className="absolute -bottom-0.5 -right-0.5 w-[14px] h-[14px] bg-[#393a41] rounded-full flex items-center justify-center">
                 <div className="w-2.5 h-2.5 bg-[#23a559] rounded-full" />
               </div>
             </div>
             <div className="flex flex-col flex-1 min-w-0 -mt-0.5">
               <span className="text-white text-[13px] font-semibold leading-tight truncate">Kamu</span>
               <span className="text-[#b5bac1] text-[11px] leading-tight truncate custom-emoji-font">kamu_123</span>
             </div>
           </div>
           <div className="flex text-[#b5bac1] items-center gap-0.5 mr-1">
             <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center hover:bg-[#404249] cursor-pointer text-base">🎤</div>
             <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center hover:bg-[#404249] cursor-pointer text-base">🎧</div>
             <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center hover:bg-[#404249] cursor-pointer text-base">⚙️</div>
           </div>
        </div>
      </div>

      {/* ===== Middle Area (Chat Main) ===== */}
      <div className="flex-1 flex flex-col bg-[#323339] relative min-w-0">
        
        {/* Header */}
        <div className="h-12 border-b border-[#1f2023] shrink-0 flex items-center px-4 shadow-sm z-10 w-full">
          <div className="flex items-center gap-2 mr-2">
            <span className="text-[24px] text-[#949ba4] font-medium leading-none pb-1">@</span>
            <h1 className="text-white font-semibold text-[16px]">OrangAsing_404</h1>
            <div className="w-[10px] h-[10px] bg-[#23a559] rounded-full shrink-0" title="Online" />
          </div>

          <div className="ml-auto flex items-center">
             <div className="text-[#b5bac1] hidden sm:flex items-center gap-4 text-[12px] font-bold tracking-wider mr-6 bg-[#2b2d31] p-1.5 px-3 rounded-lg border border-[#1e1f22]">
               <span className="uppercase text-[#949ba4]">Progress</span>
               <span className="text-[#dbdee1]">{currentScenario + 1} / {chatScripts.length}</span>
             </div>
             <div className="flex items-center gap-4 text-[#b5bac1]">
               <div className="w-6 h-6 flex items-center justify-center cursor-pointer hover:text-[#dbdee1] text-lg">📞</div>
               <div className="w-6 h-6 flex items-center justify-center cursor-pointer hover:text-[#dbdee1] text-lg">📹</div>
               <div className="w-6 h-6 flex items-center justify-center cursor-pointer hover:text-[#dbdee1] text-lg">📌</div>
             </div>
          </div>
        </div>

        {/* Chat Container (SCROLLABLE) */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-6 space-y-1 custom-scrollbar">
           
           <div className="mb-4 pt-10">
              <div className="w-[124px] h-[124px] rounded-[100%] overflow-hidden bg-[#5865f2] mb-5">
                 <img src="https://api.dicebear.com/7.x/bottts/svg?seed=OrangAsing&backgroundColor=5865f2" alt="pfp large" className="w-full h-full object-cover" />
              </div>
              <h2 className="text-[32px] font-bold text-white leading-[1.2] mb-1">OrangAsing_404</h2>
              <p className="text-[#dbdee1] text-[16px] font-medium pb-5">orangasing_404</p>
              <p className="text-[#949ba4] text-[15px] mb-5">
                This is the beginning of your direct message history with <span className="font-semibold text-white">OrangAsing_404</span>.
              </p>
              <div className="flex gap-2 text-[14px] font-medium flex-wrap">
                <div className="bg-[#2b2d31] hover:bg-[#383a40] text-white px-4 py-2 rounded cursor-pointer transition-colors border border-[#1f2023]/0">
                  2 Mutual Servers
                </div>
                <div className="bg-[#5865f2] hover:bg-[#4752c4] text-white px-4 py-2 rounded cursor-pointer transition-colors">
                  Add Friend
                </div>
                <div className="bg-[#2b2d31] hover:bg-[#383a40] text-white px-4 py-2 rounded cursor-pointer transition-colors border border-[#1f2023]/0">
                  Block
                </div>
                <div className="bg-[#da373c] hover:bg-[#c9302c] text-white px-4 py-2 rounded cursor-pointer transition-colors">
                  Report Spam
                </div>
              </div>
           </div>

           <div className="flex items-center justify-center mt-[1.5rem] mb-[0.5rem] opacity-90 px-4 group">
             <div className="h-px bg-[#3f4147] flex-1" />
             <span className="text-[12px] text-[#949ba4] font-semibold px-3 z-10">Today</span>
             <div className="h-px bg-[#3f4147] flex-1" />
           </div>

           {chatHistory.map((msg, i) => {
             if (msg.isSeparator) {
               return (
                 <div key={i} className="flex items-center justify-center my-6 px-4 group">
                   <div className="h-px bg-[#3f4147] flex-1" />
                   <span className="text-[12px] text-[#949ba4] font-semibold px-3 uppercase tracking-wider">{msg.text}</span>
                   <div className="h-px bg-[#3f4147] flex-1" />
                 </div>
               );
             }

             let hideHeader = false;
             if (i > 0 && !msg.isSeparator) {
               const prevMsg = chatHistory[i - 1];
               if (!prevMsg.isSeparator && prevMsg.isUser === msg.isUser) {
                 hideHeader = true;
               }
             }

             return (
               <ChatMessage
                 key={i}
                 message={msg.text}
                 isUser={msg.isUser}
                 time={msg.time}
                 hideHeader={hideHeader}
               />
             );
           })}
           
           {isTyping && <div className="mt-2"><TypingIndicator /></div>}
           <div className="h-1" />
        </div>

        {/* Chat Input Bar */}
        <div className="p-4 shrink-0 bg-[#323339]">
           
           {isFinished ? (
             <div className="w-full bg-[#2b2d31] border border-[#5865f2]/30 rounded-xl p-4 flex items-center justify-between shadow-sm animate-slideUp">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-[#5865f2]/20 flex items-center justify-center text-xl">✅</div>
                 <div>
                   <h3 className="text-[#dbdee1] font-semibold text-[15px]">Simulasi Selesai</h3>
                   <p className="text-[#949ba4] text-[13px]">Kamu bisa scroll ke atas untuk merekap percakapan.</p>
                 </div>
               </div>
               <button 
                 onClick={() => onComplete([...results])}
                 className="bg-[#5865f2] hover:bg-[#4752c4] text-white px-5 py-2 rounded text-[14px] font-medium transition-colors shadow-sm whitespace-nowrap"
               >
                 Lanjut ke Panduan
               </button>
             </div>
           ) : (
             <>
               {showOptions && scenario && (
                   <div className="w-full bg-[#1e1f22] border border-[#3f4147] rounded-xl p-3 mb-3 shadow-[0_4px_12px_rgba(0,0,0,0.5)] animate-slideUp">
                     <div className="text-[12px] font-bold text-[#b5bac1] uppercase tracking-wider mb-2.5 px-1 flex items-center gap-2">
                       Draft Balasan <div className="w-1 h-1 bg-[#5865f2] rounded-full" /> <span className="text-[#949ba4] uppercase font-semibold text-[10px]">Pilih salah satu</span>
                     </div>
                     <div className="flex flex-col gap-2">
                       {scenario.options.map((opt, i) => (
                         <button
                           key={i}
                           onClick={() => handleOptionSelect(opt)}
                           className="w-full text-left px-4 py-2.5 bg-[#2b2d31] hover:bg-[#383a40] hover:shadow-sm text-[#dbdee1] text-[15px] rounded-lg border border-transparent hover:border-[#4e5058]/40 focus:outline-none flex gap-3 transition-all"
                         >
                           <span className="text-[#5865f2] font-semibold w-5 text-center bg-[#5865f2]/10 rounded ">{String.fromCharCode(65 + i)}</span> 
                           {opt.label}
                         </button>
                       ))}
                     </div>
                   </div>
               )}

               <div className="bg-[#383a40] rounded-lg px-4 flex items-center min-h-[44px]">
                 <div className="w-6 h-6 rounded-full bg-[#b5bac1] flex items-center justify-center text-[#383a40] font-bold cursor-pointer hover:bg-[#dbdee1] transition-colors shrink-0 text-xl leading-none pb-0.5">
                   +
                 </div>
                 <div className="flex-1 px-4 py-3 text-[#dbdee1] text-[15px] placeholder-[#87898f] cursor-not-allowed select-none opacity-70">
                   Message @OrangAsing_404
                 </div>
                 <div className="flex items-center gap-3 shrink-0">
                   <span className="grayscale-[0.5] opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer text-xl drop-shadow">🎁</span>
                   <span className="grayscale-[0.5] opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer text-xl drop-shadow">😆</span>
                 </div>
               </div>
             </>
           )}
        </div>

      </div>

      {/* ===== Right Column (Profile Detail) ===== */}
      <div className="w-[340px] bg-[#393a41] flex-shrink-0 hidden lg:flex flex-col z-10 border-l border-[#1f2023]/30">
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          
          <div className="relative">
            {/* Banner */}
            <div className="h-[120px] bg-[#5865f2] relative">
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="w-8 h-8 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm cursor-pointer text-white transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14zm-10-7h2v-2h-2V8h-2v2H7v2h2v2h2v-2z"></path></svg>
                </div>
                <div className="w-8 h-8 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm cursor-pointer text-white font-bold leading-none pb-2 transition-colors">
                  ...
                </div>
              </div>
            </div>

            {/* Avatar */}
            <div className="absolute left-4 top-[120px] transform -translate-y-1/2 z-10">
              <div className="relative">
                <div className="w-[92px] h-[92px] rounded-full border-[6px] border-[#393a41] bg-[#393a41] cursor-pointer group overflow-hidden">
                  <img 
                    src="https://api.dicebear.com/7.x/bottts/svg?seed=OrangAsing&backgroundColor=5865f2" 
                    alt="avatar" 
                    className="w-full h-full object-cover rounded-full" 
                  />
                  <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center rounded-full">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider text-center px-1">View Profile</span>
                  </div>
                </div>
                {/* Status Badge */}
                <div className="absolute bottom-0.5 right-0.5 w-[22px] h-[22px] bg-[#393a41] rounded-full flex items-center justify-center">
                  <div className="w-[14px] h-[14px] bg-[#23a559] rounded-full" />
                </div>
              </div>
            </div>
            
            {/* Spacer — diperbesar agar avatar punya ruang */}
            <div className="h-[56px] bg-[#393a41]"></div>
          </div>

          {/* Profile Body */}
          <div className="bg-[#393a41] pb-6 pt-2">
            <div className="px-4">
              
              {/* Name Display */}
              <div className="mb-5">
                <h2 className="text-white font-bold text-[20px] leading-tight mb-1 flex items-center gap-1.5">
                  OrangAsing_404
                  <div className="bg-[#3f4048] p-0.5 rounded cursor-pointer text-[#b5bac1] hover:text-[#dbdee1]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7v-7zm4-3h2v10h-2V7zm4 6h2v4h-2v-4z"></path></svg>
                  </div>
                </h2>
                <p className="text-[#dbdee1] text-[14px] leading-none">orangasing_404</p>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#2b2d31] mb-5" />

              {/* Member Since Card */}
              <div className="bg-[#2b2d31] rounded-lg p-4 mb-3">
                <h3 className="text-[#dbdee1] text-[14px] font-medium mb-1">Member Since</h3>
                <p className="text-[#949ba4] text-[14px]">Oct 12, 2021</p>
              </div>

              {/* Mutuals Card */}
              <div className="bg-[#2b2d31] rounded-lg flex flex-col overflow-hidden">
                <div className="flex justify-between items-center px-4 py-3.5 hover:bg-[#35373c] cursor-pointer transition-colors group">
                  <span className="text-[#dbdee1] text-[14px] font-medium">Mutual Servers — 2</span>
                  <span className="text-[#949ba4] text-[18px] leading-none group-hover:text-[#dbdee1]">›</span>
                </div>
                <div className="h-px bg-[#393a41]" />
                <div className="flex justify-between items-center px-4 py-3.5 hover:bg-[#35373c] cursor-pointer transition-colors group">
                  <span className="text-[#dbdee1] text-[14px] font-medium">Mutual Friends — 1</span>
                  <span className="text-[#949ba4] text-[18px] leading-none group-hover:text-[#dbdee1]">›</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {warningModal && (
        <WarningModal tactic={warningModal.tactic} feedback={warningModal.feedback} onDismiss={handleWarningDismiss} />
      )}
    </div>
  );
}