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

const Archive040 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      type: 'cover',
      badge: "商业",
      title: "Data Flywheel",
      subtitle: "AI 时代的“贫富差距”，就是这样拉开的。",
      footer: "Serial No. 040 | AI黑话翻译局",
      visual: "flywheel"
    },
    {
      id: 2,
      type: 'content',
      header: "身份与溯源",
      title: "Data Flywheel Effect",
      translation: "“数据飞轮效应”",
      content: [
        { label: "核心身份", text: "AI 产品的增长闭环逻辑。" },
        { label: "出处", text: "借鉴自亚马逊（Amazon）的经典商业理念，但在 AI 时代，由于“数据即燃料”，这个飞轮的转速被提升到了惊人的量级。" }
      ]
    },
    {
      id: 3,
      type: 'split',
      header: "双重定义",
      top: {
        title: "标准解释",
        text: "指通过更好的 AI 模型吸引更多用户，用户产生的真实交互数据进一步训练模型，使模型变得更强，从而吸引更多用户的正向循环。",
        icon: <RefreshCw className="w-6 h-6 text-amber-400" />
      },
      bottom: {
        title: "说人话",
        text: "“强者恒强的滚雪球”。AI 越好用，用的人就越多；用的人越多，留下的“错题本”和“好评”就越多；AI 吸收这些数据变聪明，让更多人离不开它。新来的对手根本追不上这股惯性。",
        icon: <TrendingUp className="w-6 h-6 text-blue-300" />
      }
    },
    {
      id: 4,
      type: 'analogy',
      header: "生活类比",
      subHeader: "烹饪联动 🍳",
      left: { title: "闭门造车私房菜", desc: "无飞轮", icon: <User size={24} /> },
      right: { title: "吃货共创超级大厨", desc: "数据飞轮", icon: <ChefHat size={24} /> },
      explanation: "没有飞轮的厨师躲在屋里自己钻研，进步缓慢。开启飞轮的厨师开免费试吃店：菜做得不错，吸引 1 万食客；食客反馈“盐多了”；厨师精准改良，菜变得无敌好；全城的人都来吃，提供更多刁钻数据。那个闭门造车的厨师，就算智商两百，也斗不过这个被全球食客“喂”出来的智能。"
    },
    {
      id: 5,
      type: 'list',
      header: "为什么重要",
      items: [
        { title: "天然垄断", text: "先发优势会被数据飞轮无限放大，形成极高的竞争门槛。", icon: <Castle className="text-amber-400" /> },
        { title: "长尾覆盖", text: "飞轮能让 AI 遇到并学会处理那些教科书里没有的“冷门怪癖”需求。", icon: <Network className="text-blue-300" /> }
      ]
    },
    {
      id: 6,
      type: 'cards',
      header: "应该怎么看",
      cards: [
        { title: "用户即标注员", text: "每一次你对 AI 回答的点赞、重写和追问，都是在免费为巨头的飞轮加力。" }
      ]
    },
    {
      id: 7,
      type: 'warning',
      header: "注意与反思",
      items: [
        { type: 'alert', title: "注意：数据污染", text: "如果飞轮吸入的是低质量、合成或有害的数据（模型吃模型生成的废料），飞轮可能会“炸裂”导致模型崩坏。" },
        { type: 'thought', title: "反思：阶层固化", text: "当数据飞轮转到极致，世界是否会只剩下几个“全知全能”的超级大脑，而中小创业者再无翻身可能？" }
      ]
    },
    {
      id: 8,
      type: 'wide-cover', 
      badge: "商业",
      title: "数据飞轮",
      subtitle: "AI 王座的引力场",
      footer: "Serial No. 040 | AI黑话翻译局",
      visual: "flywheel"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  
  const isWide = slides[currentSlide].type === 'wide-cover';

  // Common Layout Wrapper
  const CardWrapper = ({ children, index, badge, isWideMode }: { children: React.ReactNode, index: number, badge?: string, isWideMode?: boolean }) => (
    <div className={`w-full h-full bg-[#0a050f] text-white overflow-hidden relative font-sans flex flex-col ${isWideMode ? 'justify-center' : 'items-center'} shadow-2xl`}>
      {/* Background Effects - Deep Blue / Amber for Business & Data */}
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-amber-900/10 blur-[100px] rounded-full"></div>
      
      {/* Grid Pattern */}
      <div className="absolute w-full h-full opacity-[0.03]" style={{ 
        backgroundImage: 'linear-gradient(rgba(251, 191, 36, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)', 
        backgroundSize: '40px 40px' 
      }}></div>
      
      {/* Decoration Lines */}
      <div className="absolute top-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent left-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent left-1/2 -translate-x-1/2"></div>

      {/* Dynamic Badge */}
      {badge && (
        <div className="absolute top-8 right-0 z-30">
          <div className="flex items-center gap-1 pl-3 pr-2 py-1.5 rounded-l-full font-bold text-xs tracking-widest shadow-lg bg-amber-500 text-[#0a050f] shadow-amber-500/30">
            <Tag size={10} className="text-[#0a050f]" fill="currentColor" />
            {badge}
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className={`w-full h-full z-10 flex flex-col relative ${isWideMode ? 'p-12' : 'p-8'}`}>
        {/* Top Label */}
        <div className={`flex justify-between items-center text-[10px] text-amber-500/50 tracking-widest uppercase ${isWideMode ? 'absolute top-8 left-12 right-12' : 'mb-6'}`}>
          <span>AI Jargon Translation Bureau</span>
          <span className={index === 0 || index === 7 ? 'opacity-0' : 'opacity-100'}>No. 040</span>
        </div>

        {children}

        {/* Page Indicator */}
        <div className="absolute bottom-3 left-0 w-full flex justify-center space-x-1 z-50">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-amber-500' : 'w-1 bg-slate-800'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVisuals = () => (
    <div className="relative z-10 flex items-center justify-center h-64 w-full max-w-[280px] mx-auto perspective-1000">
        <div className="relative w-56 h-56 flex items-center justify-center">
            
            {/* Outer Spinning Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-500/30 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-2 rounded-full border border-blue-500/20 animate-[spin_15s_linear_infinite_reverse]"></div>
            
            {/* Inner Core */}
            <div className="absolute w-16 h-16 bg-gradient-to-br from-amber-500 to-blue-600 rounded-full blur-md opacity-50 animate-pulse"></div>
            <div className="relative z-10 w-12 h-12 bg-[#0a050f] border border-amber-400 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(251,191,36,0.3)]">
               <RefreshCw size={24} className="text-amber-400 animate-[spin_4s_linear_infinite]" />
            </div>

            {/* 4 Sectors (Static Positions with internal animations) */}
            
            {/* Top: Users */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group">
               <div className="w-8 h-8 bg-blue-900/60 border border-blue-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-sm relative z-20">
                  <Users size={14} className="text-blue-300" />
               </div>
               <div className="mt-1 bg-[#0a050f] px-2 border border-blue-500/30 rounded text-[8px] font-mono text-blue-200 tracking-widest">用户</div>
               {/* Arrow flowing right */}
               <svg className="absolute top-1/2 left-[120%] w-12 h-12 overflow-visible" style={{transform: 'translateY(-50%)'}}>
                  <path d="M0,0 Q 20,0 20,20" fill="none" stroke="rgba(251,191,36,0.5)" strokeWidth="1" strokeDasharray="2 2" className="animate-[dash_2s_linear_infinite]"/>
                  <circle cx="20" cy="20" r="1.5" fill="#fbbf24" className="animate-ping" />
               </svg>
            </div>

            {/* Right: Data */}
            <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 flex flex-col items-center group">
               <div className="w-8 h-8 bg-amber-900/60 border border-amber-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,0.4)] backdrop-blur-sm relative z-20">
                  <Database size={14} className="text-amber-300" />
               </div>
               <div className="mt-1 bg-[#0a050f] px-2 border border-amber-500/30 rounded text-[8px] font-mono text-amber-200 tracking-widest">数据</div>
               {/* Arrow flowing down */}
               <svg className="absolute top-[120%] left-1/2 w-12 h-12 overflow-visible" style={{transform: 'translateX(-50%)'}}>
                  <path d="M0,0 Q 0,20 -20,20" fill="none" stroke="rgba(59,130,246,0.5)" strokeWidth="1" strokeDasharray="2 2" className="animate-[dash_2s_linear_infinite]"/>
                  <circle cx="-20" cy="20" r="1.5" fill="#3b82f6" className="animate-ping delay-75" />
               </svg>
            </div>

            {/* Bottom: Model */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex flex-col items-center group">
               <div className="mb-1 bg-[#0a050f] px-2 border border-blue-500/30 rounded text-[8px] font-mono text-blue-200 tracking-widest">模型</div>
               <div className="w-8 h-8 bg-blue-900/60 border border-blue-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-sm relative z-20">
                  <Brain size={14} className="text-blue-300" />
               </div>
               {/* Arrow flowing left */}
               <svg className="absolute bottom-1/2 right-[120%] w-12 h-12 overflow-visible" style={{transform: 'translateY(50%)'}}>
                  <path d="M0,0 Q -20,0 -20,-20" fill="none" stroke="rgba(251,191,36,0.5)" strokeWidth="1" strokeDasharray="2 2" className="animate-[dash_2s_linear_infinite]"/>
                  <circle cx="-20" cy="-20" r="1.5" fill="#fbbf24" className="animate-ping delay-150" />
               </svg>
            </div>

            {/* Left: Experience */}
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group">
               <div className="mt-1 bg-[#0a050f] px-2 border border-amber-500/30 rounded text-[8px] font-mono text-amber-200 tracking-widest absolute top-[110%]">体验</div>
               <div className="w-8 h-8 bg-amber-900/60 border border-amber-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,0.4)] backdrop-blur-sm relative z-20">
                  <Sparkles size={14} className="text-amber-300" />
               </div>
               {/* Arrow flowing up */}
               <svg className="absolute bottom-[120%] left-1/2 w-12 h-12 overflow-visible" style={{transform: 'translateX(-50%)'}}>
                  <path d="M0,0 Q 0,-20 20,-20" fill="none" stroke="rgba(59,130,246,0.5)" strokeWidth="1" strokeDasharray="2 2" className="animate-[dash_2s_linear_infinite]"/>
                  <circle cx="20" cy="-20" r="1.5" fill="#3b82f6" className="animate-ping delay-300" />
               </svg>
            </div>

        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes dash {
            to { stroke-dashoffset: -12; }
          }
        `}} />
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

            <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tighter leading-tight text-white drop-shadow-[0_0_15px_rgba(251,191,36,0.4)] whitespace-nowrap">
              {slide.title.split(' ')[0]} <br/>
              <span className="text-amber-400 text-4xl">{slide.title.split(' ')[1]}</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-blue-100/90 font-light tracking-widest border-t border-b border-blue-800/50 py-3 px-2 bg-blue-900/20 whitespace-nowrap">
              {slide.subtitle}
            </p>
            
            <div className="mt-8 text-xs text-amber-500/70 font-mono flex items-center gap-2">
              <Fingerprint size={12} />
              {slide.footer}
            </div>
          </div>
        );

      case 'wide-cover':
        return (
          <div className="flex-1 flex flex-row items-center justify-between h-full pt-6 relative">
             {/* Left: Starry/Network Connection Visuals */}
             <div className="w-[45%] h-full flex flex-col justify-center items-center relative pl-8">
                <div className="scale-125 relative">
                   {renderVisuals()}
                   {/* Extra Wide Decorations */}
                   <div className="absolute top-[-20px] left-[-10px] text-amber-400 opacity-30 animate-pulse"><Coins size={24} /></div>
                   <div className="absolute bottom-[-10px] right-[-10px] text-blue-400 opacity-40 animate-bounce"><TrendingUp size={24} /></div>
                </div>
             </div>

             {/* Right: Text */}
             <div className="flex-1 flex flex-col justify-center text-left z-20 pl-8 pr-12 relative">
                <div className="flex items-center gap-2 mb-6 opacity-70">
                   <Fingerprint size={14} className="text-amber-400"/>
                   <span className="text-sm text-amber-400 font-mono tracking-[0.2em]">SERIAL NO. 040</span>
                </div>
                
                <h1 className="text-8xl font-bold text-white tracking-tighter mb-6 leading-none drop-shadow-[0_0_20px_rgba(251,191,36,0.3)] whitespace-nowrap">
                  数据飞轮
                </h1>
                
                <div className="inline-block border-l-4 border-amber-400 pl-6 py-2 bg-gradient-to-r from-blue-900/40 to-transparent rounded-r-lg">
                  <span className="text-3xl font-light tracking-wide text-blue-100 whitespace-nowrap">
                    AI 王座的引力场
                  </span>
                </div>
             </div>
          </div>
        );

      case 'content':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <h2 className="text-3xl font-bold text-amber-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
            <div className="flex-1 space-y-8">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                 <div className="text-xs text-blue-400 mb-2 uppercase tracking-wider">Term</div>
                 <div className="text-3xl font-bold text-white mb-2 leading-tight font-serif italic">{slide.title}</div>
                 {slide.translation && (
                   <div className="text-sm text-amber-200 mt-3 border-t border-slate-800 pt-3">
                     {slide.translation}
                   </div>
                 )}
              </div>
              
              {slide.content.map((item: any, idx: number) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-sm text-amber-400 font-mono uppercase border-b border-slate-800 pb-1 w-fit">{item.label}</h3>
                  <p className="text-lg leading-relaxed text-slate-300 font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'split':
        return (
          <div className="flex-1 flex flex-col pt-4">
             <h2 className="text-3xl font-bold text-amber-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
             <div className="space-y-6">
                <div className="bg-amber-950/30 border border-amber-500/20 p-6 rounded-2xl relative overflow-hidden">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.top.icon}
                      <h3 className="text-xl font-bold text-amber-300">{slide.top.title}</h3>
                   </div>
                   <p className="text-sm text-amber-100/70 leading-relaxed">{slide.top.text}</p>
                </div>

                <div className="flex justify-center">
                    <div className="h-8 w-[1px] bg-slate-700"></div>
                </div>

                <div className="bg-blue-950/20 border border-blue-500/20 p-6 rounded-2xl">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.bottom.icon}
                      <h3 className="text-xl font-bold text-blue-400">{slide.bottom.title}</h3>
                   </div>
                   <p className="text-base text-blue-50 leading-relaxed">{slide.bottom.text}</p>
                </div>
             </div>
          </div>
        );

      case 'analogy':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <div className="flex justify-between items-end mb-8 border-b border-slate-800 pb-4">
               <h2 className="text-3xl font-bold text-amber-400">{slide.header}</h2>
               <span className="text-sm text-slate-500">{slide.subHeader}</span>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-slate-900/80 border border-slate-800 p-4 rounded-lg flex flex-col items-center text-center opacity-80">
                    <div className="mb-2 text-slate-400">{slide.left.icon}</div>
                    <div className="font-bold text-sm text-slate-300">{slide.left.title}</div>
                    <div className="text-xs text-blue-600 mt-1">{slide.left.desc}</div>
                </div>
                <div className="flex items-center text-amber-500 font-bold">→</div>
                <div className="flex-1 bg-gradient-to-br from-amber-900/30 to-blue-900/30 border border-amber-500/40 p-4 rounded-lg flex flex-col items-center text-center shadow-[0_0_20px_rgba(251,191,36,0.15)]">
                    <div className="mb-2 text-amber-400">{slide.right.icon}</div>
                    <div className="font-bold text-sm text-amber-100">{slide.right.title}</div>
                    <div className="text-xs text-amber-300/80 mt-1">{slide.right.desc}</div>
                </div>
            </div>

            <div className="bg-white/5 p-5 rounded-xl border-l-2 border-amber-500">
                <p className="text-base leading-7 text-slate-300 text-justify">
                    {slide.explanation}
                </p>
            </div>
          </div>
        );

      case 'list':
        return (
            <div className="flex-1 flex flex-col pt-4">
               <h2 className="text-3xl font-bold text-amber-400 mb-10 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
               <div className="space-y-8">
                  {slide.items.map((item: any, idx: number) => (
                      <div key={idx} className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-800"></div>
                          <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-amber-500"></div>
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
                <h2 className="text-3xl font-bold text-amber-400 mb-8 text-center">{slide.header}</h2>
                <div className="flex flex-col gap-4">
                   {slide.cards.map((card: any, idx: number) => (
                       <div key={idx} className="group relative bg-[#0a0f16] p-6 rounded-2xl border border-slate-800 hover:border-amber-500/50 transition-all duration-300">
                           <div className="absolute -top-3 left-6 bg-[#0a050f] px-2 text-xs font-mono text-slate-500 group-hover:text-amber-400 transition-colors">
                               Focus 0{idx + 1}
                           </div>
                           <h3 className="text-lg font-bold text-amber-100 mb-1">{card.title}</h3>
                           <p className="text-slate-400 text-sm leading-relaxed">{card.text}</p>
                       </div>
                   ))}
                </div>
             </div>
         );

      case 'warning':
          return (
              <div className="flex-1 flex flex-col pt-4">
                 <h2 className="text-3xl font-bold text-amber-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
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
                 <div className="mt-auto mb-8 text-center opacity-30 text-[10px] font-mono tracking-[0.5em] text-amber-500">
                     END OF ARCHIVE 040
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
        <div className={`w-full bg-[#0a050f] shadow-2xl border-4 border-slate-900 relative transition-all duration-500 ${
           isWide 
             ? 'aspect-[2.35/1] rounded-2xl p-2' 
             : 'aspect-[9/16] rounded-[3rem] p-3'
        }`}>
           <div className={`w-full h-full overflow-hidden bg-[#0a050f] ${isWide ? 'rounded-xl' : 'rounded-[2.2rem]'}`}>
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
          <span className="text-amber-400/70 font-mono text-sm min-w-[3ch] text-center">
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

export default Archive040;