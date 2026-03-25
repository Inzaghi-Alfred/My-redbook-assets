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
  CheckSquare, ListTodo, MousePointerClick
} from 'lucide-react';

const ArchiveSpecial = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      type: 'cover',
      badge: "号外",
      title: "OpenClaw 小龙虾",
      subtitle: "2026 年，AI 终于不再“只说不练”了。",
      footer: "Special Edition | AI黑话翻译局",
      visual: "openclaw"
    },
    {
      id: 2,
      type: 'content',
      header: "身份与溯源",
      title: "OpenClaw (小龙虾)",
      translation: "“The AI that actually does things.”",
      content: [
        { label: "核心身份", text: "基于 Computer Use 2.0 架构的开源自动化智能体。" },
        { label: "爆火原因", text: "它解决了 AI 代理最难的“最后一公里”——在不需要 API 对接的情况下，像真人一样直接操作任何网页和软件。" }
      ]
    },
    {
      id: 3,
      type: 'split',
      header: "双重定义",
      top: {
        title: "标准解释",
        text: "一个高度集成的智能体框架，利用多模态视觉理解和实时动作规划，直接接管用户的图形界面（GUI），执行跨应用、跨平台的复杂长链任务。",
        icon: <Move3d className="w-6 h-6 text-blue-400" />
      },
      bottom: {
        title: "说人话",
        text: "“给 AI 装上云端手脚”。你不用写代码对接，只要告诉它：“把这50份简历填进表格，给合格的人发邮件”。它会自己打开浏览器、切换 Tab、打字发送。",
        icon: <Grab className="w-6 h-6 text-cyan-300" />
      }
    },
    {
      id: 4,
      type: 'analogy',
      header: "生活类比",
      subHeader: "烹饪联动 🍳",
      left: { title: "指挥干活的方丈", desc: "传统 AI (Chat)", icon: <MessageSquare size={24} /> },
      right: { title: "抢过围裙的大师傅", desc: "OpenClaw", icon: <ChefHat size={24} /> },
      explanation: "传统 AI 像个方丈。你问怎么炒肉，他告诉你步骤，最后还得你亲自下锅。OpenClaw 像个急脾气的老师傅。他看你手生，直接说“闪开”，抢过锅铲，自己看火候、撒盐、出锅，最后把盘子也洗了。它不教你怎么做，它直接替你做完。"
    },
    {
      id: 5,
      type: 'list',
      header: "为什么重要",
      items: [
        { title: "生产力解放", text: "大量的重复性白领工作（填表、审稿、比价、搬运数据）将被彻底自动化。", icon: <Rocket className="text-cyan-400" /> },
        { title: "交互革命", text: "以后我们可能不再需要“学习使用软件”，只需要“指挥 AI 使用软件”。", icon: <MousePointerClick className="text-blue-300" /> }
      ]
    },
    {
      id: 6,
      type: 'cards',
      header: "应该怎么看",
      cards: [
        { title: "跨越临界点", text: "从“语言模型”到“行为模型”：2026 年是行动大模型（Action Model）的真正元年。" }
      ]
    },
    {
      id: 7,
      type: 'warning',
      header: "注意与反思",
      items: [
        { type: 'alert', title: "注意：信任边界", text: "当你让 OpenClaw 接管电脑，意味着它拥有了你的登录态和隐私。安全授权将成为最大的技术挑战。" },
        { type: 'thought', title: "反思：看戏的人", text: "如果 AI 成了“做事的人”，人类变成了纯粹“看戏的人”，那我们工作中的职业成就感将从何而来？" }
      ]
    },
    {
      id: 8,
      type: 'wide-cover', 
      badge: "号外",
      title: "OpenClaw",
      subtitle: "当 AI 拥有了‘手感’",
      footer: "Special Edition | AI黑话翻译局",
      visual: "openclaw"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  
  const isWide = slides[currentSlide].type === 'wide-cover';

  // Common Layout Wrapper
  const CardWrapper = ({ children, index, badge, isWideMode }: { children: React.ReactNode, index: number, badge?: string, isWideMode?: boolean }) => (
    <div className={`w-full h-full bg-[#030812] text-white overflow-hidden relative font-sans flex flex-col ${isWideMode ? 'justify-center' : 'items-center'} shadow-2xl`}>
      {/* Background Effects - 2026 Industrial Tech (Deep Blue/Cyan) */}
      <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[60%] bg-blue-900/20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[70%] h-[60%] bg-cyan-900/10 blur-[100px] rounded-full"></div>
      
      {/* Subtle Blueprint/Grid Pattern for Industrial Feel */}
      <div className="absolute w-full h-full opacity-[0.03]" style={{ 
        backgroundImage: 'linear-gradient(rgba(34, 211, 238, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.5) 1px, transparent 1px)', 
        backgroundSize: '40px 40px' 
      }}></div>
      
      {/* Decoration Lines */}
      <div className="absolute top-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent left-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent left-1/2 -translate-x-1/2"></div>

      {/* Dynamic Badge */}
      {badge && (
        <div className="absolute top-8 right-0 z-30">
          <div className="flex items-center gap-1 pl-3 pr-2 py-1.5 rounded-l-full font-bold text-xs tracking-widest shadow-lg bg-cyan-400 text-[#030812] shadow-cyan-400/30">
            <Tag size={10} className="text-[#030812]" fill="currentColor" />
            {badge}
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className={`w-full h-full z-10 flex flex-col relative ${isWideMode ? 'p-12' : 'p-8'}`}>
        {/* Top Label */}
        <div className={`flex justify-between items-center text-[10px] text-blue-400/60 tracking-widest uppercase ${isWideMode ? 'absolute top-8 left-12 right-12' : 'mb-6'}`}>
          <span>AI Jargon Translation Bureau</span>
          <span className={`text-cyan-500 ${index === 0 || index === 7 ? 'opacity-0' : 'opacity-100'}`}>SPECIAL ISSUE</span>
        </div>

        {children}

        {/* Page Indicator */}
        <div className="absolute bottom-3 left-0 w-full flex justify-center space-x-1 z-50">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-cyan-400' : 'w-1 bg-slate-800'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVisuals = () => (
    <div className="relative z-10 flex items-center justify-center h-64 w-full max-w-[280px] mx-auto perspective-1000">
        
        {/* Background: Manipulated Windows (The "GUI" being controlled) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-40">
           <div className="absolute top-4 left-0 w-24 h-16 border border-blue-500/30 bg-blue-950/20 rounded-lg flex items-center justify-center transform -rotate-12 -translate-z-10 backdrop-blur-sm">
              <ListTodo size={16} className="text-blue-400/50" />
           </div>
           <div className="absolute top-8 right-0 w-24 h-20 border border-cyan-500/30 bg-cyan-950/20 rounded-lg flex items-center justify-center transform rotate-6 -translate-z-20 backdrop-blur-sm">
              <AppWindow size={20} className="text-cyan-400/50" />
           </div>
           <div className="absolute bottom-4 left-8 w-20 h-12 border border-slate-500/30 bg-slate-900/20 rounded-lg flex items-center justify-center transform rotate-12 -translate-z-5 backdrop-blur-sm">
              <Mail size={14} className="text-slate-400/50" />
           </div>
        </div>

        {/* Center: The Code Claw */}
        <div className="relative z-30 flex flex-col items-center justify-center mt-4">
            
            {/* The Claw (Digital/Translucent) */}
            <div className="relative animate-[bounce_3s_ease-in-out_infinite]">
               <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full"></div>
               <Grab size={80} className="text-cyan-300 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" strokeWidth={1} />
               
               {/* Digital code overlay on the claw */}
               <div className="absolute inset-0 overflow-hidden rounded-full mask-image-claw">
                  <div className="text-[6px] font-mono text-cyan-200/40 leading-none break-all animate-[slideDown_10s_linear_infinite]">
                     {Array(50).fill('10XF ').join('')}
                  </div>
               </div>
            </div>

            {/* The Task Progress Bar (Being gripped) */}
            <div className="mt-[-10px] w-48 h-3 bg-blue-950 border border-blue-500/50 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.4)] overflow-hidden relative z-40">
               <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full animate-[progressLoad_3s_ease-in-out_infinite]"></div>
            </div>
            
            {/* Action Label */}
            <div className="mt-3 bg-cyan-950/80 border border-cyan-500/50 px-3 py-0.5 rounded text-[8px] font-mono text-cyan-200 tracking-widest backdrop-blur-md animate-pulse">
               AUTO_EXECUTING...
            </div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slideDown {
            0% { transform: translateY(-50%); }
            100% { transform: translateY(0); }
          }
          @keyframes progressLoad {
            0% { width: 0%; }
            50% { width: 70%; }
            100% { width: 100%; }
          }
        `}} />
    </div>
  );

  const renderSlideContent = (slide: any) => {
    switch (slide.type) {
      case 'cover':
        return (
          <div className="flex-1 flex flex-col justify-center items-center text-center relative">
            <div className="relative mb-6 group w-full">
              {renderVisuals()}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tighter leading-tight text-white drop-shadow-[0_0_15px_rgba(34,211,238,0.4)] whitespace-nowrap">
              {slide.title.split(' ')[0]} <br/>
              <span className="text-cyan-400 text-4xl">{slide.title.split(' ')[1]}</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-blue-100/90 font-light tracking-widest border-t border-b border-blue-800/50 py-3 px-2 bg-blue-900/20 whitespace-nowrap">
              {slide.subtitle}
            </p>
            
            <div className="mt-8 text-xs text-cyan-500/70 font-mono flex items-center gap-2">
              <Fingerprint size={12} />
              {slide.footer}
            </div>
          </div>
        );

      case 'wide-cover':
        return (
          <div className="flex-1 flex flex-row items-center justify-between h-full pt-6 relative">
             {/* Left: Code/Action Stream */}
             <div className="w-[30%] h-full flex flex-col justify-center items-end relative pr-8 border-r border-blue-900/30 opacity-60">
                <div className="flex flex-col gap-3 w-full font-mono text-[10px] text-cyan-500/80 text-right">
                   <div className="animate-pulse">{'>>'} find_element("#submit")</div>
                   <div className="animate-pulse delay-75">{'>>'} mouse_click()</div>
                   <div className="text-blue-400">Action Success.</div>
                   <div className="w-full h-[1px] bg-blue-900/50 my-2"></div>
                   <div className="animate-pulse delay-150">{'>>'} read_screen()</div>
                   <div>{'>>'} parse_data()</div>
                </div>
                <div className="mt-8 font-mono text-[10px] text-blue-500 tracking-widest text-right">
                   COMPUTER_USE_2.0<br/>[ONLINE]
                </div>
             </div>

             {/* Center: Title */}
             <div className="flex-1 flex flex-col justify-center text-center z-20 px-8 relative">
                <div className="flex items-center justify-center gap-2 mb-6 opacity-70">
                   <Fingerprint size={14} className="text-cyan-400"/>
                   <span className="text-sm text-cyan-400 font-mono tracking-[0.2em]">SPECIAL ISSUE</span>
                </div>
                
                <h1 className="text-8xl font-bold text-white tracking-tighter mb-6 leading-none drop-shadow-[0_0_20px_rgba(34,211,238,0.3)] whitespace-nowrap">
                  OpenClaw
                </h1>
                
                <div className="inline-block border-l-4 border-cyan-400 pl-6 py-2 bg-gradient-to-r from-blue-900/40 to-transparent rounded-r-lg">
                  <span className="text-3xl font-light tracking-wide text-blue-100 whitespace-nowrap">
                    当 AI 拥有了‘手感’
                  </span>
                </div>
             </div>

             {/* Right: The Claw Visual */}
             <div className="w-[30%] h-full flex items-center justify-center relative pl-8 border-l border-blue-900/30">
                <div className="scale-125 relative opacity-80">
                   <div className="absolute inset-0 bg-cyan-500/20 blur-[60px] rounded-full animate-pulse"></div>
                   <Grab size={100} className="text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.5)] animate-bounce" strokeWidth={1} />
                   {/* Target reticle */}
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-cyan-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                </div>
             </div>
          </div>
        );

      case 'content':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <h2 className="text-3xl font-bold text-cyan-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
            <div className="flex-1 space-y-8">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                 <div className="text-xs text-blue-400 mb-2 uppercase tracking-wider">Term</div>
                 <div className="text-3xl font-bold text-white mb-2 leading-tight font-serif italic">{slide.title}</div>
                 {slide.translation && (
                   <div className="text-sm text-cyan-200 mt-3 border-t border-slate-800 pt-3">
                     {slide.translation}
                   </div>
                 )}
              </div>
              
              {slide.content.map((item: any, idx: number) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-sm text-cyan-400 font-mono uppercase border-b border-slate-800 pb-1 w-fit">{item.label}</h3>
                  <p className="text-lg leading-relaxed text-slate-300 font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'split':
        return (
          <div className="flex-1 flex flex-col pt-4">
             <h2 className="text-3xl font-bold text-cyan-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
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

                <div className="bg-cyan-950/20 border border-cyan-500/20 p-6 rounded-2xl">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.bottom.icon}
                      <h3 className="text-xl font-bold text-cyan-400">{slide.bottom.title}</h3>
                   </div>
                   <p className="text-base text-cyan-50 leading-relaxed">{slide.bottom.text}</p>
                </div>
             </div>
          </div>
        );

      case 'analogy':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <div className="flex justify-between items-end mb-8 border-b border-slate-800 pb-4">
               <h2 className="text-3xl font-bold text-cyan-400">{slide.header}</h2>
               <span className="text-sm text-slate-500">{slide.subHeader}</span>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-slate-900/80 border border-slate-800 p-4 rounded-lg flex flex-col items-center text-center opacity-80">
                    <div className="mb-2 text-slate-400">{slide.left.icon}</div>
                    <div className="font-bold text-sm text-slate-300">{slide.left.title}</div>
                    <div className="text-xs text-blue-600 mt-1">{slide.left.desc}</div>
                </div>
                <div className="flex items-center text-cyan-500 font-bold">→</div>
                <div className="flex-1 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/40 p-4 rounded-lg flex flex-col items-center text-center shadow-[0_0_20px_rgba(34,211,238,0.15)]">
                    <div className="mb-2 text-cyan-400">{slide.right.icon}</div>
                    <div className="font-bold text-sm text-cyan-100">{slide.right.title}</div>
                    <div className="text-xs text-cyan-300/80 mt-1">{slide.right.desc}</div>
                </div>
            </div>

            <div className="bg-white/5 p-5 rounded-xl border-l-2 border-cyan-500">
                <p className="text-base leading-7 text-slate-300 text-justify">
                    {slide.explanation}
                </p>
            </div>
          </div>
        );

      case 'list':
        return (
            <div className="flex-1 flex flex-col pt-4">
               <h2 className="text-3xl font-bold text-cyan-400 mb-10 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
               <div className="space-y-8">
                  {slide.items.map((item: any, idx: number) => (
                      <div key={idx} className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-800"></div>
                          <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-cyan-500"></div>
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
                <h2 className="text-3xl font-bold text-cyan-400 mb-8 text-center">{slide.header}</h2>
                <div className="flex flex-col gap-4">
                   {slide.cards.map((card: any, idx: number) => (
                       <div key={idx} className="group relative bg-[#0a0f16] p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300">
                           <div className="absolute -top-3 left-6 bg-[#030812] px-2 text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
                               Focus 0{idx + 1}
                           </div>
                           <h3 className="text-lg font-bold text-cyan-100 mb-1">{card.title}</h3>
                           <p className="text-slate-400 text-sm leading-relaxed">{card.text}</p>
                       </div>
                   ))}
                </div>
             </div>
         );

      case 'warning':
          return (
              <div className="flex-1 flex flex-col pt-4">
                 <h2 className="text-3xl font-bold text-cyan-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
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
                 <div className="mt-auto mb-8 text-center opacity-30 text-[10px] font-mono tracking-[0.5em] text-cyan-500">
                     END OF SPECIAL ISSUE
                 </div>
              </div>
          );
      default:
        return null;
    }
  };

  return (
    <div className="w-full min-h-screen bg-black flex items-center justify-center p-4 font-sans">
      <div className={`flex flex-col items-center gap-6 w-full ${isWide ? 'max-w-4xl' : 'max-w-md'} transition-all duration-500`}>
        {/* Main Frame */}
        <div className={`w-full bg-[#030812] shadow-2xl border-4 border-slate-900 relative transition-all duration-500 ${
           isWide 
             ? 'aspect-[2.35/1] rounded-2xl p-2' 
             : 'aspect-[9/16] rounded-[3rem] p-3'
        }`}>
           <div className={`w-full h-full overflow-hidden bg-[#030812] ${isWide ? 'rounded-xl' : 'rounded-[2.2rem]'}`}>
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
          <span className="text-cyan-400/70 font-mono text-sm min-w-[3ch] text-center">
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

export default ArchiveSpecial;