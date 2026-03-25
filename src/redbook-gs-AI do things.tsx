import React, { useState } from 'react';
import { 
  Brain, Cpu, ChefHat, Zap, AlertTriangle, Layers, ChevronRight, ChevronLeft, 
  Fingerprint, Search, Tag, Keyboard, Sparkles, Rocket, MessageSquare, 
  Code2, Minimize2, Database, Soup, Heart, Gauge, Quote, Library, 
  BookOpen, FileText, RefreshCw, ScrollText, Link, Bot, Utensils, 
  AppWindow, Box, ListMusic, Wrench, Map, CheckCircle, PlayCircle,
  Settings, UserCog, Briefcase, TrendingUp, Server, BarChart3, 
  Scale, Factory, Coins, Puzzle, Scissors, Receipt, Wallet, Type,
  Blocks, ScanLine, Wand2, Lightbulb, Mic2, Compass, Castle,
  MessageCircle, LayoutTemplate, Hourglass, Atom, FlaskConical, Dna,
  Plug, Power, Activity, Network, Flame, Circle, Infinity, Baby,
  ShieldCheck, Globe, Eye, Grid, GitCommit, GitMerge, Share2,
  Aperture, Disc, Sun, Radiation, Target, Focus, MousePointer2,
  Binary, AudioWaveform, Languages, Ear, GitBranch, GitPullRequest,
  Workflow, Cog, Feather, PenTool, Mountain, User, UserPlus,
  Grab, Hand, Crosshair, BoxSelect, Move3d, Cloud, Hammer,
  Video, Mic, Image, Music, DraftingCompass, Ruler, Building2,
  Hexagon, Split, CircuitBoard, Users, UserCheck, ThumbsUp, Star, SlidersHorizontal,
  Cuboid, Axis3d, LandPlot, EyeOff, FileQuestion, BookKey, Wind, Droplets, Ghost,
  Tornado, ArrowDownToLine, ListChecks, Bird, Repeat, Shuffle,
  Skull, Eclipse, Mail, Plane, Palette, ShoppingCart, ActivitySquare,
  Usb, Cable, HardDrive, FolderSync, PlugZap, CloudRain, Droplet, Archive,
  VenetianMask, Filter, FileCheck2, HeartHandshake, GitCompare, Megaphone,
  CheckSquare, ListTodo
} from 'lucide-react';

const Archive039 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      type: 'cover',
      badge: "进化",
      title: "The AI that actually does things",
      subtitle: "告别聊天时代：\nAI 不再是你的“顾问”，而是“员工”。",
      footer: "Serial No. 039 | AI黑话翻译局",
      visual: "action-core"
    },
    {
      id: 2,
      type: 'content',
      header: "核心解构",
      title: "The AI that actually does things.",
      translation: "“真正能干活的 AI。”",
      content: [
        { label: "提出背景", text: "随着 Agent（智能体）技术爆发，大模型不再只满足于生成文本（Output），而是开始产生行动（Action）。" },
        { label: "潜台词", text: "“别再问我怎么做了，直接看我做完了。”" }
      ]
    },
    {
      id: 3,
      type: 'split',
      header: "深度思辨",
      top: {
        title: "从“说”到“做”",
        text: "以前你问 AI“怎么去大理”，它给你写 500 字攻略；现在的 AI 听完，直接帮你订好了机票、酒店和租车。",
        icon: <MessageSquare className="w-6 h-6 text-slate-400" />
      },
      bottom: {
        title: "闭环能力",
        text: "智能的价值不再取决于它知道多少（Knowledge），而在于它能搞定多少任务（Task Completion）。",
        icon: <CheckSquare className="w-6 h-6 text-orange-400" />
      }
    },
    {
      id: 4,
      type: 'analogy',
      header: "生活类比",
      subHeader: "烹饪联动 🍳",
      left: { title: "纸上谈兵的评论家", desc: "只会说的 AI", icon: <BookOpen size={24} /> },
      right: { title: "自带食材上门做饭", desc: "能干活的 AI", icon: <ChefHat size={24} /> },
      explanation: "只会说的 AI 像个键盘侠。你跟他说饿了，他能给你讲出满汉全席的 108 种做法，但他不会下厨房。能干活的 AI 像个行动派。你还没说完，他已经系好围裙、洗好菜、点着火，最后直接把热腾腾的饭端到你面前。结论：我们要的不是“懂菜”的，我们要的是“能吃上饭”的。"
    },
    {
      id: 5,
      type: 'list',
      header: "为什么重要",
      items: [
        { title: "生产力飞跃", text: "AI 开始接管繁琐的端到端流程，人类从执行者变为决策者。", icon: <Rocket className="text-orange-400" /> },
        { title: "商业模式重构", text: "计费方式可能从“按 Token 付费”变成“按任务结果付费”。", icon: <Coins className="text-blue-400" /> }
      ]
    },
    {
      id: 6,
      type: 'cards',
      header: "我们应该怎么用",
      cards: [
        { title: "学会放权", text: "练习如何给 AI 明确的目标（Goal）和授权（Permission），而不是具体步骤。" },
        { title: "构建 Skill", text: "为你的 AI 接入更多的 MCP 插件和 API，给它“手脚”。" }
      ]
    },
    {
      id: 7,
      type: 'warning',
      header: "注意与反思",
      items: [
        { type: 'alert', title: "注意：误操作风险", text: "当 AI 拥有“执行权”，一个错误的指令可能导致真实的财务损失或数据删除。" },
        { type: 'thought', title: "反思：人类的忙碌", text: "如果 AI 帮我们干了所有的活，那人类剩下的那点“忙碌感”，是否就是我们脆弱自尊的最后防线？" }
      ]
    },
    {
      id: 8,
      type: 'wide-cover', 
      badge: "公众号封面",
      title: "AI Agent",
      subtitle: "从对话框走向工作流",
      footer: "Serial No. 039 | AI黑话翻译局",
      visual: "action-core"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  
  const isWide = slides[currentSlide].type === 'wide-cover';

  // Common Layout Wrapper
  const CardWrapper = ({ children, index, badge, isWideMode }: { children: React.ReactNode, index: number, badge?: string, isWideMode?: boolean }) => (
    <div className={`w-full h-full bg-[#0a0f16] text-white overflow-hidden relative font-sans flex flex-col ${isWideMode ? 'justify-center' : 'items-center'} shadow-2xl`}>
      {/* Background Effects - Deep Work Blue to Action Orange */}
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-orange-900/10 blur-[100px] rounded-full"></div>
      
      {/* Subtle Grid Pattern for "Workspace" feel */}
      <div className="absolute w-full h-full opacity-[0.03]" style={{ 
        backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249, 115, 22, 0.5) 1px, transparent 1px)', 
        backgroundSize: '40px 40px' 
      }}></div>
      
      {/* Decoration Lines */}
      <div className="absolute top-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent left-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent left-1/2 -translate-x-1/2"></div>

      {/* Dynamic Badge */}
      {badge && (
        <div className="absolute top-8 right-0 z-30">
          <div className="flex items-center gap-1 pl-3 pr-2 py-1.5 rounded-l-full font-bold text-xs tracking-widest shadow-lg bg-orange-500 text-[#0a0f16] shadow-orange-500/30">
            <Tag size={10} className="text-[#0a0f16]" fill="currentColor" />
            {badge}
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className={`w-full h-full z-10 flex flex-col relative ${isWideMode ? 'p-12' : 'p-8'}`}>
        {/* Top Label */}
        <div className={`flex justify-between items-center text-[10px] text-blue-500/50 tracking-widest uppercase ${isWideMode ? 'absolute top-8 left-12 right-12' : 'mb-6'}`}>
          <span>AI Jargon Translation Bureau</span>
          <span className={index === 0 || index === 7 ? 'opacity-0' : 'opacity-100'}>No. 039</span>
        </div>

        {children}

        {/* Page Indicator */}
        <div className="absolute bottom-3 left-0 w-full flex justify-center space-x-1 z-50">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-orange-500' : 'w-1 bg-slate-800'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVisuals = () => (
    <div className="relative z-10 flex items-center justify-center h-64 w-full max-w-[280px] mx-auto perspective-1000">
        
        {/* Background: Dissolving Chatbot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-dashed border-slate-600/30 rounded-2xl flex items-center justify-center opacity-30 animate-[pulse_4s_ease-in-out_infinite]">
           <MessageSquare size={100} className="text-slate-500/20" strokeWidth={1} />
           <span className="absolute top-[-20px] text-[8px] font-mono text-slate-500 tracking-widest">LEGACY_CHAT_UI_DISSOLVING...</span>
        </div>

        {/* Center: The Action Core */}
        <div className="relative z-20 flex items-center justify-center">
            {/* Core Glow */}
            <div className="absolute inset-0 bg-orange-500/20 blur-2xl rounded-full animate-pulse"></div>
            
            {/* Core Mechanical Hub */}
            <div className="relative w-20 h-20 bg-blue-950 border border-blue-500/50 rounded-full shadow-[0_0_30px_rgba(249,115,22,0.3)] flex items-center justify-center z-20 overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-orange-500/20 animate-[spin_4s_linear_infinite]"></div>
               <Bot size={36} className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] z-10" />
            </div>

            {/* Tentacles / Action Arms */}
            <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                {/* Arm 1: Desktop/File */}
                <div className="absolute top-[-10px] left-1/2 w-[2px] h-20 bg-gradient-to-t from-blue-500/80 to-transparent origin-bottom -translate-x-1/2 -rotate-45">
                   <div className="absolute -top-6 -left-4 w-10 h-10 bg-blue-900/60 border border-blue-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-md -rotate-[315deg]">
                      <AppWindow size={16} className="text-blue-300" />
                   </div>
                </div>
                
                {/* Arm 2: Booking/Plane */}
                <div className="absolute top-1/2 right-[-10px] w-20 h-[2px] bg-gradient-to-r from-orange-500/80 to-transparent origin-left -translate-y-1/2 -rotate-15">
                   <div className="absolute -right-6 -top-4 w-10 h-10 bg-orange-900/60 border border-orange-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.4)] backdrop-blur-md rotate-[15deg]">
                      <Plane size={16} className="text-orange-300" />
                   </div>
                </div>

                {/* Arm 3: Code */}
                <div className="absolute bottom-[-10px] left-1/2 w-[2px] h-20 bg-gradient-to-b from-blue-500/80 to-transparent origin-top -translate-x-1/2 rotate-45">
                   <div className="absolute -bottom-6 -left-4 w-10 h-10 bg-blue-900/60 border border-blue-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-md -rotate-[45deg]">
                      <Code2 size={16} className="text-blue-300" />
                   </div>
                </div>

                {/* Arm 4: Email */}
                <div className="absolute top-1/2 left-[-10px] w-20 h-[2px] bg-gradient-to-l from-orange-500/80 to-transparent origin-right -translate-y-1/2 rotate-15">
                   <div className="absolute -left-6 -top-4 w-10 h-10 bg-orange-900/60 border border-orange-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.4)] backdrop-blur-md -rotate-[15deg]">
                      <Mail size={16} className="text-orange-300" />
                   </div>
                </div>
            </div>
        </div>
    </div>
  );

  const renderSlideContent = (slide: any) => {
    switch (slide.type) {
      case 'cover':
        return (
          <div className="flex-1 flex flex-col justify-center items-center text-center relative">
            <div className="relative mb-4 group w-full">
              {renderVisuals()}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tighter leading-tight text-white drop-shadow-[0_0_15px_rgba(249,115,22,0.4)]">
              The AI that<br/>
              <span className="text-orange-400 font-serif italic text-4xl">actually does things</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-blue-100/90 font-light tracking-widest border-t border-b border-blue-800/50 py-3 px-4 bg-blue-900/20 whitespace-pre-line leading-relaxed">
              {slide.subtitle}
            </p>
            
            <div className="mt-8 text-xs text-blue-500/70 font-mono flex items-center gap-2">
              <Fingerprint size={12} />
              {slide.footer}
            </div>
          </div>
        );

      case 'wide-cover':
        return (
          <div className="flex-1 flex flex-row items-center justify-between h-full pt-6 relative">
             {/* Left: Legacy Chat Dissolving */}
             <div className="w-[30%] h-full flex flex-col justify-center items-end relative pr-8 border-r border-blue-900/30 opacity-40">
                <div className="flex flex-col gap-4 w-full">
                   <div className="self-end bg-slate-800/50 p-2 rounded-lg rounded-tr-none w-3/4 animate-[pulse_3s_infinite]"><div className="w-full h-1 bg-slate-600 rounded-full"></div></div>
                   <div className="self-start bg-slate-700/30 p-2 rounded-lg rounded-tl-none w-4/5 animate-[pulse_4s_infinite]"><div className="w-full h-1 bg-slate-600/50 rounded-full mb-1"></div><div className="w-1/2 h-1 bg-slate-600/50 rounded-full"></div></div>
                   <div className="self-end bg-slate-800/50 p-2 rounded-lg rounded-tr-none w-1/2 animate-[pulse_2s_infinite]"><div className="w-full h-1 bg-slate-600 rounded-full"></div></div>
                </div>
                <div className="mt-8 font-mono text-[10px] text-slate-500 tracking-widest text-right">
                   LEGACY_CHAT<br/>[DEPRECATED]
                </div>
             </div>

             {/* Center: Title */}
             <div className="flex-1 flex flex-col justify-center text-center z-20 px-8 relative">
                <div className="flex items-center justify-center gap-2 mb-6 opacity-70">
                   <Fingerprint size={14} className="text-orange-400"/>
                   <span className="text-sm text-orange-400 font-mono tracking-[0.2em]">SERIAL NO. 039</span>
                </div>
                
                <h1 className="text-8xl font-bold text-white tracking-tighter mb-6 leading-none drop-shadow-[0_0_20px_rgba(249,115,22,0.3)] whitespace-nowrap">
                  AI Agent
                </h1>
                
                <div className="inline-block border-l-4 border-orange-500 pl-6 py-2 bg-gradient-to-r from-blue-900/40 to-transparent rounded-r-lg">
                  <span className="text-3xl font-light tracking-wide text-blue-100 whitespace-nowrap">
                    从对话框走向工作流
                  </span>
                </div>
             </div>

             {/* Right: Active Workflow / Progress */}
             <div className="w-[30%] h-full flex flex-col justify-center items-start relative pl-8 border-l border-blue-900/30">
                <div className="w-full flex flex-col gap-4">
                   <div className="flex items-center gap-3">
                      <CheckCircle size={16} className="text-orange-400" />
                      <div className="flex-1 h-1 bg-blue-900/50 rounded-full overflow-hidden">
                         <div className="w-full h-full bg-orange-400 rounded-full"></div>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <CheckCircle size={16} className="text-orange-400" />
                      <div className="flex-1 h-1 bg-blue-900/50 rounded-full overflow-hidden">
                         <div className="w-full h-full bg-orange-400 rounded-full"></div>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <Loader size={16} className="text-blue-400 animate-spin" />
                      <div className="flex-1 h-1 bg-blue-900/50 rounded-full overflow-hidden">
                         <div className="w-2/3 h-full bg-blue-400 rounded-full animate-pulse"></div>
                      </div>
                   </div>
                </div>
                <div className="mt-8 font-mono text-[10px] text-blue-400 tracking-widest text-left">
                   AUTONOMOUS_EXECUTION<br/>[ACTIVE]
                </div>
             </div>
          </div>
        );

      case 'content':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <h2 className="text-3xl font-bold text-orange-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
            <div className="flex-1 space-y-8">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                 <div className="text-xs text-blue-400 mb-2 uppercase tracking-wider">The Quote</div>
                 {/* 动态调整长文本字号 */}
                 <div className={`${slide.title.length > 30 ? 'text-xl' : 'text-3xl'} font-bold text-white mb-2 leading-tight font-serif italic`}>
                    "{slide.title}"
                 </div>
                 {slide.translation && (
                   <div className="text-sm text-slate-400 mt-3 border-t border-slate-800 pt-3">
                     {slide.translation}
                   </div>
                 )}
              </div>
              
              {slide.content.map((item: any, idx: number) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-sm text-orange-400 font-mono uppercase border-b border-slate-800 pb-1 w-fit">{item.label}</h3>
                  <p className="text-lg leading-relaxed text-slate-300 font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'split':
        return (
          <div className="flex-1 flex flex-col pt-4">
             <h2 className="text-3xl font-bold text-orange-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
             <div className="space-y-6">
                <div className="bg-blue-950/30 border border-blue-500/20 p-6 rounded-2xl relative overflow-hidden">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.top.icon}
                      <h3 className="text-xl font-bold text-blue-300">{slide.top.title}</h3>
                   </div>
                   <p className="text-sm text-blue-100/70 leading-relaxed">{slide.top.text}</p>
                </div>

                <div className="flex justify-center">
                    <div className="h-8 w-[1px] bg-slate-700"></div>
                </div>

                <div className="bg-orange-950/20 border border-orange-500/20 p-6 rounded-2xl">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.bottom.icon}
                      <h3 className="text-xl font-bold text-orange-400">{slide.bottom.title}</h3>
                   </div>
                   <p className="text-base text-orange-50 leading-relaxed">{slide.bottom.text}</p>
                </div>
             </div>
          </div>
        );

      case 'analogy':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <div className="flex justify-between items-end mb-8 border-b border-slate-800 pb-4">
               <h2 className="text-3xl font-bold text-orange-400">{slide.header}</h2>
               <span className="text-sm text-slate-500">{slide.subHeader}</span>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-blue-950/30 border border-blue-900/50 p-4 rounded-lg flex flex-col items-center text-center opacity-80">
                    <div className="mb-2 text-blue-500">{slide.left.icon}</div>
                    <div className="font-bold text-sm text-blue-300">{slide.left.title}</div>
                    <div className="text-xs text-blue-600 mt-1">{slide.left.desc}</div>
                </div>
                <div className="flex items-center text-orange-500 font-bold">→</div>
                <div className="flex-1 bg-gradient-to-br from-orange-900/30 to-blue-900/30 border border-orange-500/40 p-4 rounded-lg flex flex-col items-center text-center shadow-[0_0_20px_rgba(249,115,22,0.15)]">
                    <div className="mb-2 text-orange-400">{slide.right.icon}</div>
                    <div className="font-bold text-sm text-orange-100">{slide.right.title}</div>
                    <div className="text-xs text-orange-300/80 mt-1">{slide.right.desc}</div>
                </div>
            </div>

            <div className="bg-slate-800/50 p-5 rounded-xl border-l-2 border-orange-500">
                <p className="text-base leading-7 text-slate-300 text-justify">
                    {slide.explanation}
                </p>
            </div>
          </div>
        );

      case 'list':
        return (
            <div className="flex-1 flex flex-col pt-4">
               <h2 className="text-3xl font-bold text-orange-400 mb-10 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
               <div className="space-y-8">
                  {slide.items.map((item: any, idx: number) => (
                      <div key={idx} className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-700"></div>
                          <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-orange-500"></div>
                          <div className="flex items-center gap-2 mb-2">
                             {item.icon}
                             <h3 className="text-xl font-bold text-white">{item.title}</h3>
                          </div>
                          <p className="text-slate-400 leading-relaxed">{item.text}</p>
                      </div>
                  ))}
               </div>
            </div>
        );

      case 'cards':
         return (
             <div className="flex-1 flex flex-col pt-4 justify-center">
                <h2 className="text-3xl font-bold text-orange-400 mb-8 text-center">{slide.header}</h2>
                <div className="flex flex-col gap-4">
                   {slide.cards.map((card: any, idx: number) => (
                       <div key={idx} className="group relative bg-[#0a0f16] p-6 rounded-2xl border border-slate-800 hover:border-orange-500/50 transition-all duration-300">
                           <div className="absolute -top-3 left-6 bg-[#050a0f] px-2 text-xs font-mono text-slate-500 group-hover:text-orange-400 transition-colors">
                               Focus 0{idx + 1}
                           </div>
                           <h3 className="text-lg font-bold text-orange-100 mb-1">{card.title}</h3>
                           <p className="text-slate-400 text-sm leading-relaxed">{card.text}</p>
                       </div>
                   ))}
                </div>
             </div>
         );

      case 'warning':
          return (
              <div className="flex-1 flex flex-col pt-4">
                 <h2 className="text-3xl font-bold text-orange-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
                 <div className="space-y-6">
                    {slide.items.map((item: any, idx: number) => (
                        <div key={idx} className={`p-6 rounded-xl border ${item.type === 'alert' ? 'bg-red-950/20 border-red-500/30' : 'bg-slate-900 border-slate-700'}`}>
                            <div className="flex items-center gap-3 mb-3">
                                {item.type === 'alert' ? <AlertTriangle className="text-red-400" /> : <Brain className="text-slate-400" />}
                                <h3 className={`text-lg font-bold ${item.type === 'alert' ? 'text-red-300' : 'text-slate-200'}`}>{item.title}</h3>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                 </div>
                 <div className="mt-auto mb-8 text-center opacity-30 text-[10px] font-mono tracking-[0.5em] text-orange-500">
                     END OF ARCHIVE 039
                 </div>
              </div>
          );
      default:
        return null;
    }
  };

  // Helper for loader icon in wide view
  const Loader = ({size, className}: {size: number, className: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
  );

  return (
    <div className="w-full min-h-screen bg-black flex items-center justify-center p-4 font-sans">
      <div className={`flex flex-col items-center gap-6 w-full ${isWide ? 'max-w-4xl' : 'max-w-md'} transition-all duration-500`}>
        {/* Main Frame */}
        <div className={`w-full bg-[#050a0f] shadow-2xl border-4 border-slate-900 relative transition-all duration-500 ${
           isWide 
             ? 'aspect-[2.35/1] rounded-2xl p-2' 
             : 'aspect-[9/16] rounded-[3rem] p-3'
        }`}>
           <div className={`w-full h-full overflow-hidden bg-[#050a0f] ${isWide ? 'rounded-xl' : 'rounded-[2.2rem]'}`}>
              <CardWrapper index={currentSlide} badge={slides[currentSlide].badge} isWideMode={isWide}>
                {renderSlideContent(slides[currentSlide])}
              </CardWrapper>
           </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 bg-slate-900 p-2 rounded-full shadow-lg border border-slate-800">
          <button onClick={prevSlide} className="p-3 hover:bg-slate-800 rounded-full text-white transition-colors">
            <ChevronLeft size={24} />
          </button>
          <span className="text-orange-400/70 font-mono text-sm min-w-[3ch] text-center">
            {currentSlide + 1}/{slides.length}
          </span>
          <button onClick={nextSlide} className="p-3 hover:bg-slate-800 rounded-full text-white transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="text-slate-600 text-xs text-center">
          {isWide ? '宽屏封面模式 (2.35:1)' : '图文卡片模式 (9:16)'}<br/>
          推荐使用系统截图工具保存图片
        </div>
      </div>
    </div>
  );
};

export default Archive039;