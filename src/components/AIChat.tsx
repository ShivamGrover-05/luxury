"use client";

import React, { useState, useEffect, useRef, FormEvent } from "react";
import HeroShader from "./HeroShader";

interface Message {
  id: string;
  sender: "bot" | "user";
  text?: string;
  timestamp: string;
}

const VolumeIcon = () => (
  <svg className="w-4 h-4 text-primary/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M11 5L6 9H2v6h4l5 4V5z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HistoryIcon = () => (
  <svg className="w-4 h-4 text-primary/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
    <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 2a10 10 0 0 0-10 10h2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: "Hi 👋 I'm your Luxury Car Concierge.\n\nLooking for a pre-owned luxury car? Tell me what you're looking for and I'll help you find the right match.",
      timestamp: "10:30 AM",
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [flowState, setFlowState] = useState<string>("start");
  const [isOpen, setIsOpen] = useState(false);
  
  // Buyer profile form data collected progressively
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    city: "",
    timeline: "",
    payment: "",
    budget: "",
    testDrive: "",
    testDriveDay: "",
    testDriveTime: "",
    interestType: "General Search",
    carName: "Luxury Car Selection"
  });

  const chatContainerRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping, flowState]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const timeStr = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Add user message to display
    const userMsg: Message = {
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      sender: "user",
      text,
      timestamp: timeStr,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate concierge response delay
    setTimeout(() => {
      let botText = "";
      let nextState = flowState;
      const query = text.toLowerCase();

      // Gather state updates locally first
      let updatedName = formData.name;
      let updatedMobile = formData.mobile;
      let updatedCity = formData.city;
      let updatedTimeline = formData.timeline;
      let updatedPayment = formData.payment;
      let updatedBudget = formData.budget;
      let updatedTestDrive = formData.testDrive;
      let updatedTestDriveDay = formData.testDriveDay;
      let updatedTestDriveTime = formData.testDriveTime;
      let updatedInterestType = formData.interestType;
      let updatedCarName = formData.carName;

      if (flowState === "general_search") {
        updatedCarName = text;
      } else if (flowState === "general_body") {
        updatedInterestType = `${updatedCarName} (${text})`;
      } else if (flowState === "collect_name") {
        updatedName = text;
      } else if (flowState === "collect_mobile") {
        updatedMobile = text;
      } else if (flowState === "collect_city") {
        updatedCity = text;
      } else if (flowState === "collect_timeline") {
        updatedTimeline = text;
      } else if (flowState === "collect_payment") {
        updatedPayment = text;
      } else if (flowState === "collect_budget") {
        updatedBudget = text;
      } else if (flowState === "collect_testdrive") {
        updatedTestDrive = text;
      } else if (flowState === "testdrive_day") {
        updatedTestDriveDay = text;
      } else if (flowState === "testdrive_time") {
        updatedTestDriveTime = text;
      }

      // Concierge flow routing logic
      if (flowState === "start") {
        if (query.includes("find my car") || query.includes("find") || query.includes("search")) {
          botText = "What kind of luxury car are you looking for?";
          nextState = "general_search";
        } else if (query.includes("browse")) {
          botText = "I can show you our premium collection. Before we browse, let's capture a few details.\n\nMay I know your name?";
          nextState = "collect_name";
        } else if (query.includes("sell")) {
          botText = "Listing your luxury car is easy. We offer 0% dealer commission and full direct dealing. Would you like to schedule an expert inspection to verify your asset?";
          nextState = "sell_car_inspection";
        } else {
          botText = "Absolutely. I can help you take this forward.\n\nBefore I connect you with our concierge team, I'd like to understand a few things so we can assist you better. May I know your name?";
          nextState = "collect_name";
        }
      } 
      else if (flowState === "sell_car_inspection") {
        if (query.includes("yes")) {
          botText = "We can arrange a 250-point expert inspection at your location. May I know your name to schedule it?";
          nextState = "collect_name";
        } else {
          botText = "No problem. Let me know if you would like to find a car instead.\n\nLooking for a pre-owned luxury car? Tell me what you're looking for and I'll help you find the right match.";
          nextState = "start";
        }
      }
      else if (flowState === "general_search") {
        botText = "Got it. Are you looking for an SUV, sedan, or are you open to both?";
        nextState = "general_body";
      }
      else if (flowState === "general_body") {
        botText = "Perfect. May I know your name so we can save this search?";
        nextState = "collect_name";
      }
      else if (flowState === "collect_name") {
        botText = `Thanks, ${updatedName}. What's the best mobile number for our concierge team to reach you?`;
        nextState = "collect_mobile";
      }
      else if (flowState === "collect_mobile") {
        botText = "Which city are you currently based in?";
        nextState = "collect_city";
      }
      else if (flowState === "collect_city") {
        botText = "When are you planning to purchase?";
        nextState = "collect_timeline";
      }
      else if (flowState === "collect_timeline") {
        botText = "How are you planning to purchase the car?";
        nextState = "collect_payment";
      }
      else if (flowState === "collect_payment") {
        botText = "Is the current asking price within your expected budget?";
        nextState = "collect_budget";
      }
      else if (flowState === "collect_budget") {
        botText = "Would you like to arrange a private viewing or test drive?";
        nextState = "collect_testdrive";
      }
      else if (flowState === "collect_testdrive") {
        if (query.includes("yes") || query.includes("schedule")) {
          botText = "Which day would work best for you?";
          nextState = "testdrive_day";
        } else {
          botText = `Perfect, ${updatedName}. Here's what I've noted:\n\n• Car: ${updatedInterestType || updatedCarName || "Luxury Car Selection"}\n• City: ${updatedCity}\n• Purchase timeline: ${updatedTimeline}\n• Purchase method: ${updatedPayment}\n• Test Drive: Not requested\n\nI'll now connect you with our luxury car concierge team.`;
          nextState = "summary";
        }
      }
      else if (flowState === "testdrive_day") {
        botText = "What time would you prefer?";
        nextState = "testdrive_time";
      }
      else if (flowState === "testdrive_time") {
        botText = `Perfect, ${updatedName}. Here's what I've noted:\n\n• Car: ${updatedInterestType || updatedCarName || "Luxury Car Selection"}\n• City: ${updatedCity}\n• Purchase timeline: ${updatedTimeline}\n• Purchase method: ${updatedPayment}\n• Test Drive: Scheduled (${updatedTestDriveDay} at ${text})\n\nI'll now connect you with our luxury car concierge team.`;
        nextState = "summary";
      }
      else if (flowState === "summary") {
        botText = "Connecting you to our team... A concierge specialist will contact you shortly via call or WhatsApp. Thank you for choosing Luxury Car India.";
        nextState = "handoff_done";
      }

      // Synchronize states
      setFormData({
        name: updatedName,
        mobile: updatedMobile,
        city: updatedCity,
        timeline: updatedTimeline,
        payment: updatedPayment,
        budget: updatedBudget,
        testDrive: updatedTestDrive,
        testDriveDay: updatedTestDriveDay,
        testDriveTime: updatedTestDriveTime,
        interestType: updatedInterestType,
        carName: updatedCarName
      });

      setFlowState(nextState);

      const botMsg: Message = {
        id: `bot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        sender: "bot",
        text: botText,
        timestamp: timeStr,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    handleSendMessage(inputVal);
    setInputVal("");
  };

  const handleResetChat = () => {
    setFlowState("start");
    setFormData({
      name: "",
      mobile: "",
      city: "",
      timeline: "",
      payment: "",
      budget: "",
      testDrive: "",
      testDriveDay: "",
      testDriveTime: "",
      interestType: "General Search",
      carName: "Luxury Car Selection"
    });
    setMessages([
      {
        id: "welcome-reset",
        sender: "bot",
        text: "Hi 👋 I'm your Luxury Car Concierge.\n\nLooking for a pre-owned luxury car? Tell me what you're looking for and I'll help you find the right match.",
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      }
    ]);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#0b0b0b]/90 border border-primary/40 text-primary hover:border-primary hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 rounded-full px-5 py-3 flex items-center gap-3 backdrop-blur-md cursor-pointer group shadow-2xl"
        >
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="font-label-caps text-xs tracking-widest font-bold">AI CONCIERGE</span>
          <span className="text-primary text-sm group-hover:rotate-45 transition-transform duration-300">✦</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in w-[92vw] sm:w-[390px]">
      <div className="glass-panel border-primary/20 rounded-2xl overflow-hidden flex flex-col h-[520px] max-h-[85vh] w-full shadow-2xl relative bg-[#070707]/95 p-4 justify-between transition-all duration-300">
        {/* Background WebGL Shader */}
        <HeroShader />

        {/* Header Panel */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-primary text-sm select-none">✦</span>
            <span className="font-label-caps text-on-surface text-[11px] tracking-widest font-bold">
              AI CONCIERGE
            </span>
            <div className="flex items-center gap-1.5 bg-[#0b0b0b] border border-primary/20 rounded-full px-3 py-1 ml-4 shadow-[0_0_8px_rgba(212,175,55,0.05)]">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[8px] font-label-caps text-on-surface-variant/80 tracking-widest font-bold uppercase">
                ONLINE
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="w-7 h-7 rounded-full border border-primary/20 flex items-center justify-center hover:border-primary/60 transition-colors bg-white/[0.02] cursor-pointer"
              onClick={handleResetChat}
              title="Reset conversation"
            >
              <HistoryIcon />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full border border-primary/20 flex items-center justify-center hover:border-primary/60 hover:text-white transition-colors bg-white/[0.02] cursor-pointer text-primary/80 text-xs"
              title="Close concierge"
            >
              ✕
            </button>
          </div>
        </div>

      {/* Chat scroll content */}
      <div
        ref={chatContainerRef}
        className="relative z-10 flex-1 overflow-y-auto py-3 space-y-4 chat-container-scrollbar pr-1"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 items-start ${msg.sender === "user" ? "justify-end" : ""} animate-fade-in`}>
            {msg.sender === "bot" && (
              <div className="w-7 h-7 rounded-full border border-primary/25 bg-[#111111] flex items-center justify-center shrink-0">
                <span className="text-primary text-[10px]">✦</span>
              </div>
            )}
            <div className={`flex flex-col gap-1 max-w-[85%] ${msg.sender === "user" ? "items-end" : ""}`}>
              <span className="font-label-caps text-on-surface-variant/60 text-[9px] tracking-wider font-bold">
                {msg.sender === "bot" ? "AI CONCIERGE" : "YOU"}
              </span>
              <div className={`px-4 py-2.5 rounded-2xl shadow-md border ${
                msg.sender === "user" 
                  ? "bg-primary text-black border-transparent font-medium rounded-tr-none" 
                  : "bg-[#161616]/90 border-white/5 text-on-surface rounded-tl-none"
              }`}>
                <p className="text-xs leading-relaxed whitespace-pre-line">{msg.text}</p>
                <span className="text-[8px] opacity-40 block text-right mt-1 font-medium">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Dynamic Action Panels */}
        {flowState === "start" && (
          <div className="space-y-3 pt-2 animate-fade-in relative z-10">
            <div className="flex items-center justify-center gap-2 text-primary/80 font-label-caps text-[8px] tracking-widest my-1 font-bold">
              <span className="opacity-30">◇──✦──◇</span>
              <span>SELECT AN INTENT</span>
              <span className="opacity-30">◇──✦──◇</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleSendMessage("Find My Car")}
                className="bg-[#0b0c0c]/85 border border-primary/20 hover:border-primary rounded-xl p-2.5 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-all duration-300 cursor-pointer h-[70px]"
              >
                <span className="text-[10px] font-bold text-on-surface">Find My Car</span>
                <span className="text-[7.5px] text-on-surface-variant/60 mt-0.5">Search luxury models</span>
              </button>
              <button
                onClick={() => handleSendMessage("Browse Luxury Cars")}
                className="bg-[#0b0c0c]/85 border border-primary/20 hover:border-primary rounded-xl p-2.5 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-all duration-300 cursor-pointer h-[70px]"
              >
                <span className="text-[10px] font-bold text-on-surface">Browse Luxury Cars</span>
                <span className="text-[7.5px] text-on-surface-variant/60 mt-0.5">Explore active collection</span>
              </button>
              <button
                onClick={() => handleSendMessage("Sell My Car")}
                className="bg-[#0b0c0c]/85 border border-primary/20 hover:border-primary rounded-xl p-2.5 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-all duration-300 cursor-pointer h-[70px]"
              >
                <span className="text-[10px] font-bold text-on-surface">Sell My Car</span>
                <span className="text-[7.5px] text-on-surface-variant/60 mt-0.5">Request inspection</span>
              </button>
              <button
                onClick={() => handleSendMessage("Talk to Our Team")}
                className="bg-[#0b0c0c]/85 border border-primary/20 hover:border-primary rounded-xl p-2.5 flex flex-col items-center justify-center text-center hover:scale-[1.02] transition-all duration-300 cursor-pointer h-[70px]"
              >
                <span className="text-[10px] font-bold text-on-surface">Talk to Our Team</span>
                <span className="text-[7.5px] text-on-surface-variant/60 mt-0.5">Chat with specialist</span>
              </button>
            </div>
          </div>
        )}

        {flowState === "sell_car_inspection" && (
          <div className="flex flex-wrap gap-2 pt-2 animate-fade-in relative z-10 justify-center">
            {["Yes, Schedule It", "No"].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSendMessage(opt)}
                className="px-4 py-2 rounded-full border border-primary/30 bg-[#080808]/75 text-on-surface hover:border-primary hover:text-primary text-[10px] font-medium transition-all cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {flowState === "general_body" && (
          <div className="flex flex-wrap gap-2 pt-2 animate-fade-in relative z-10 justify-center">
            {["SUV", "Sedan", "Open to Both"].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSendMessage(opt)}
                className="px-4 py-2 rounded-full border border-primary/30 bg-[#080808]/75 text-on-surface hover:border-primary hover:text-primary text-[10px] font-medium transition-all cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {flowState === "collect_timeline" && (
          <div className="flex flex-wrap gap-2 pt-2 animate-fade-in relative z-10 justify-center">
            {["Within 7 days", "Within 30 days", "1–3 months", "Just exploring"].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSendMessage(opt)}
                className="px-4 py-2 rounded-full border border-primary/30 bg-[#080808]/75 text-on-surface hover:border-primary hover:text-primary text-[10px] font-medium transition-all cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {flowState === "collect_payment" && (
          <div className="flex flex-wrap gap-2 pt-2 animate-fade-in relative z-10 justify-center">
            {["Full Payment", "Bank Finance", "Need Financing Assistance", "Not Decided"].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSendMessage(opt)}
                className="px-4 py-2 rounded-full border border-primary/30 bg-[#080808]/75 text-on-surface hover:border-primary hover:text-primary text-[10px] font-medium transition-all cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {flowState === "collect_budget" && (
          <div className="flex flex-wrap gap-2 pt-2 animate-fade-in relative z-10 justify-center">
            {["Yes", "Slightly Above Budget", "I Would Like to Negotiate", "Just Exploring"].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSendMessage(opt)}
                className="px-4 py-2 rounded-full border border-primary/30 bg-[#080808]/75 text-on-surface hover:border-primary hover:text-primary text-[10px] font-medium transition-all cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {flowState === "collect_testdrive" && (
          <div className="flex flex-wrap gap-2 pt-2 animate-fade-in relative z-10 justify-center">
            {["Yes, Schedule It", "Maybe Later", "No"].map((opt) => (
              <button
                key={opt}
                onClick={() => handleSendMessage(opt)}
                className="px-4 py-2 rounded-full border border-primary/30 bg-[#080808]/75 text-on-surface hover:border-primary hover:text-primary text-[10px] font-medium transition-all cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {flowState === "summary" && (
          <div className="flex justify-center pt-2 animate-fade-in relative z-10 w-full">
            <button
              onClick={() => handleSendMessage("Connect With Concierge")}
              className="bg-primary text-black font-label-caps text-[10px] font-bold tracking-[0.15em] px-8 py-3 rounded-full hover:scale-105 shadow-[0_4px_15px_rgba(212,175,55,0.25)] transition-all duration-300 cursor-pointer uppercase w-full max-w-[280px]"
            >
              Connect With Concierge
            </button>
          </div>
        )}

        {isTyping && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-7 h-7 rounded-full border border-primary/25 bg-[#111111] flex items-center justify-center shrink-0">
              <span className="text-primary text-[10px]">✦</span>
            </div>
            <div className="bg-[#161616]/90 border border-white/5 text-on-surface px-4 py-2 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-md">
              <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
              <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
              <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
            </div>
          </div>
        )}
      </div>

      {/* Input Console */}
      <div className="relative z-10 w-full border-t border-white/5 pt-3">
        <form onSubmit={handleFormSubmit} className="relative w-full">
          <div className="relative flex items-center bg-[#070707] border border-primary/45 rounded-xl px-4 py-1.5 shadow-[0_0_12px_rgba(212,175,55,0.06)] focus-within:border-primary focus-within:shadow-[0_0_16px_rgba(212,175,55,0.12)] transition-all">
            <div className="text-primary/75 mr-2 select-none flex items-center justify-center">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" />
              </svg>
            </div>
            <div className="flex-1 flex flex-col items-start justify-center pr-10">
              <input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="w-full bg-transparent border-0 text-xs text-on-surface placeholder:text-on-surface-variant/40 outline-none focus:ring-0 py-0.5"
                placeholder="What are you looking for?"
                type="text"
                disabled={flowState === "handoff_done"}
              />
              <span className="text-[8px] text-on-surface-variant/40 tracking-wide select-none font-medium mt-0.5">
                Try &quot;Find me a BMW X5 under ₹80L&quot;
              </span>
            </div>
            <button
              type="submit"
              disabled={flowState === "handoff_done"}
              className="absolute right-2.5 w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center hover:scale-105 transition-all cursor-pointer shadow-[0_2px_8px_rgba(212,175,55,0.25)] disabled:opacity-40 disabled:pointer-events-none"
            >
              <svg className="w-3.5 h-3.5 transform rotate-45 -translate-x-[1px] translate-y-[0.5px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
              </svg>
            </button>
          </div>
        </form>
        {/* Footnote */}
        <div className="text-center text-[7px] font-label-caps text-on-surface-variant/20 tracking-[0.25em] pt-2.5 mt-0.5 border-t border-white/5">
          LUXURY CAR INDIA • AI CONCIERGE
        </div>
      </div>
    </div>
  </div>
);
}
