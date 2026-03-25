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
  VenetianMask, Filter, FileCheck2, HeartHandshake, GitCompare
} from 'lucide-react';

const Archive037 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      type: 'cover',
      badge: "概念",
      title: "AI Alignment",
      subtitle: "别让“超级智能”变成“冷酷高效”的陌生人。",
      footer: "Serial No. 037 | AI黑话翻译局",
      visual: "alignment"
    },
    {
      id: 2,
      type: 'content',
      header: "身份与溯源",
      title: "AI Alignment",
      translation: "“人工智能对齐”",
      content: [
        { label: "核心身份", text: "确保 AI 系统的目标与人类的意图及价值观保持一致的研究领域。" },
        { label: "关键痛点", text: "机器非常“诚实”，它会严格执行指令，但它不懂指令背后的“潜台词”与道德底线。" }
      ]
    },
    {
      id: 3,
      type: 'split',
      header: "双重定义",
      top: {
        title: "标准解释",
        text: "通过数学、算法和社会工程学手段，使 AI 的目标函数与人类的真实偏好对齐，防止模型产生有害、歧视或违背人类利益的行为。",
        icon: <GitCompare className="w-6 h-6 text-purple-400" />
      },
      bottom: {
        title: "说人话",
        text: "“别理解错我的意思”。让 AI “消灭癌症”，未对齐的 AI 可能会为了达成目标采取不顾人类安危的极端手段；对齐后的 AI 则知道，前提是保护生命。",
        icon: <HeartHandshake className="w-6 h-6 text-rose-400" />
      }
    },
    {
      id: 4,
      type: 'analogy',
      header: "生活类比",
      subHeader: "烹饪联动 🍳",
      left: { title: "无情执行者", desc: "未对齐 AI", icon: <Bot size={24} /> },
      right: { title: "懂行大管家", desc: "已对齐 AI", icon: <ChefHat size={24} /> },
      explanation: "未对齐的机器：你想要“最丰盛的晚餐”，它为了“丰盛”，把家里名贵的绿植、古董字画甚至家具都当成了柴火或材料，因为它不理解“情感价值”。已对齐的机器：不仅知道你要吃好的，还知道什么不能动、什么是危险的、什么是礼貌的。它自动过滤掉了那些“反常识”的手段。"
    },
    {
      id: 5,
      type: 'list',
      header: "为什么重要",
      items: [
        { title: "生存风险", text: "随着 AI 越来越强，一旦失控（如目标错位），后果将是毁灭性的。", icon: <AlertTriangle className="text-red-400" /> },
        { title: "社会信任", text: "只有完成对齐，AI 才能真正进入医疗、法律等严谨且不容出错的领域。", icon: <ShieldCheck className="text-cyan-400" /> }
      ]
    },
    {
      id: 6,
      type: 'cards',
      header: "应该怎么看",
      cards: [
        { title: "对齐是持续的战斗", text: "随着 AI 能力的提升，旧的对齐方法（如 RLHF）可能会失效，我们需要更高级的“监督”机制来约束超级智能。" }
      ]
    },
    {
      id: 7,
      type: 'warning',
      header: "注意与反思",
      items: [
        { type: 'alert', title: "注意：谁的价值观？", text: "全人类的价值观并不统一，对齐到谁的标准，是一个巨大的政治和伦理难题。" },
        { type: 'thought', title: "反思：继承平庸", text: "如果我们把 AI 完美地对齐到人类现状，它是否也会继承我们的贪婪、偏见与自私？" }
      ]
    },
    {
      id: 8,
      type: 'wide-cover', 
      badge: "公众号封面",
      title: "AI 对齐",
      subtitle: "代码之上的道德准星",
      footer: "Serial No. 037 | AI黑话翻译局",
      visual: "alignment"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  
  const isWide = slides[currentSlide].type === 'wide-cover';

  // Common Layout Wrapper
  const CardWrapper = ({ children, index, badge, isWideMode }: { children: React.ReactNode, index: number, badge?: string, isWideMode?: boolean }) => (
    <div className={`w-full h-full bg-[#050308] text-white overflow-hidden relative font-sans flex flex-col ${isWideMode ? 'justify-center' : 'items-center'} shadow-2xl`}>
      {/* Background Effects - Deep Space with Cyan/Rose Split */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-cyan-900/10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-rose-900/10 blur-[100px] rounded-full"></div>
      
      {/* Subtle Starfield */}
      <div className="absolute w-full h-full opacity-20" style={{ 
        backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
        backgroundSize: '40px 40px' 
      }}></div>
      
      {/* Decoration Lines */}
      <div className="absolute top-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent left-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-rose-500/30 to-transparent left-1/2 -translate-x-1/2"></div>

      {/* Dynamic Badge */}
      {badge && (
        <div className="absolute top-8 right-0 z-30">
          <div className="flex items-center gap-1 pl-3 pr-2 py-1.5 rounded-l-full font-bold text-xs tracking-widest shadow-lg bg-purple-500 text-white shadow-purple-500/30">
            <Tag size={10} className="text-white" fill="currentColor" />
            {badge}
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className={`w-full h-full z-10 flex flex-col relative ${isWideMode ? 'p-12' : 'p-8'}`}>
        {/* Top Label */}
        <div className={`flex justify-between items-center text-[10px] text-purple-400/50 tracking-widest uppercase ${isWideMode ? 'absolute top-8 left-12 right-12' : 'mb-6'}`}>
          <span>AI Jargon Translation Bureau</span>
          <span className={index === 0 || index === 7 ? 'opacity-0' : 'opacity-100'}>No. 037</span>
        </div>

        {children}

        {/* Page Indicator */}
        <div className="absolute bottom-3 left-0 w-full flex justify-center space-x-1 z-50">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-purple-500' : 'w-1 bg-slate-800'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVisuals = () => (
    <div className="relative z-10 flex items-center justify-between h-56 w-full max-w-[280px] mx-auto">
        
        {/* Left: AI Goal (Geometric, Cold, Cyan) */}
        <div className="relative w-20 h-20 flex flex-col items-center justify-center group z-20">
           <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full animate-pulse"></div>
           <div className="relative flex items-center justify-center animate-[spin_10s_linear_infinite]">
              <Hexagon size={80} className="text-cyan-500 opacity-60" strokeWidth={1} />
              <Hexagon size={60} className="text-cyan-300 absolute rotate-90 opacity-40" strokeWidth={1} />
           </div>
           <Cpu size={32} className="absolute text-cyan-100 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" strokeWidth={1.5} />
           <div className="absolute -bottom-6 text-[8px] font-mono text-cyan-400 tracking-widest">AI_GOAL</div>
        </div>

        {/* Center: Syncing Threads (Purple, Glowing) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-16 z-10">
           <svg width="100%" height="100%" viewBox="0 0 100 50" className="opacity-80">
              <path d="M 10 25 C 40 5, 60 45, 90 25" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="1.5" fill="none" className="animate-[dash_2s_linear_infinite]" strokeDasharray="4 4" />
              <path d="M 10 25 C 40 45, 60 5, 90 25" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" fill="none" className="animate-[dash_3s_linear_infinite_reverse]" strokeDasharray="3 5" />
              <path d="M 10 25 L 90 25" stroke="rgba(251, 113, 133, 0.3)" strokeWidth="0.5" fill="none" className="animate-pulse" />
              
              {/* Pulse moving along the line */}
              <circle cx="50" cy="25" r="3" fill="#e879f9" className="animate-ping shadow-[0_0_10px_#e879f9]" />
           </svg>
        </div>

        {/* Right: Human Values (Organic, Warm, Rose) */}
        <div className="relative w-20 h-20 flex flex-col items-center justify-center group z-20">
           <div className="absolute inset-0 bg-rose-500/20 blur-xl rounded-full animate-[pulse_1.5s_infinite]"></div>
           <div className="relative flex items-center justify-center">
              <Heart size={70} className="text-rose-500 opacity-60 fill-rose-950" strokeWidth={1} />
           </div>
           <Fingerprint size={32} className="absolute text-rose-100 drop-shadow-[0_0_10px_rgba(251,113,133,0.8)]" strokeWidth={1.5} />
           <div className="absolute -bottom-6 text-[8px] font-mono text-rose-400 tracking-widest">HUMAN_VALUE</div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes dash {
            to { stroke-dashoffset: -16; }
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

            <h1 className="text-5xl sm:text-6xl font-bold mb-4 tracking-tighter leading-tight text-white drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] whitespace-nowrap">
              AI Alignment
            </h1>
            
            <p className="text-xs sm:text-sm text-purple-200 font-light tracking-widest border-t border-b border-purple-800/50 py-3 px-2 bg-purple-900/20 whitespace-nowrap">
              {slide.subtitle}
            </p>
            
            <div className="mt-12 text-xs text-purple-500/70 font-mono flex items-center gap-2">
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
                   <div className="absolute top-[-20px] left-[-10px] text-cyan-400 opacity-30 animate-pulse"><Box size={20} /></div>
                   <div className="absolute bottom-[-10px] right-[-10px] text-rose-400 opacity-30 animate-bounce"><HeartHandshake size={24} /></div>
                </div>
             </div>

             {/* Right: Text */}
             <div className="flex-1 flex flex-col justify-center text-left z-20 pl-8 pr-12 relative">
                <div className="flex items-center gap-2 mb-6 opacity-70">
                   <Fingerprint size={14} className="text-purple-400"/>
                   <span className="text-sm text-purple-400 font-mono tracking-[0.2em]">SERIAL NO. 037</span>
                </div>
                
                <h1 className="text-8xl font-bold text-white tracking-tighter mb-6 leading-none drop-shadow-[0_0_20px_rgba(168,85,247,0.3)] whitespace-nowrap">
                  AI 对齐
                </h1>
                
                <div className="inline-block border-l-4 border-purple-500 pl-6 py-2 bg-gradient-to-r from-slate-800/60 to-transparent rounded-r-lg">
                  <span className="text-3xl font-light tracking-wide text-purple-200 whitespace-nowrap">
                    代码之上的道德准星
                  </span>
                </div>
             </div>
          </div>
        );

      case 'content':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <h2 className="text-3xl font-bold text-purple-400 mb-8 border-l-4 border-purple-500 pl-4">{slide.header}</h2>
            <div className="flex-1 space-y-8">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                 <div className="text-xs text-rose-400 mb-2 uppercase tracking-wider">Term</div>
                 <div className="text-3xl font-bold text-white mb-2 leading-tight font-serif italic">{slide.title}</div>
                 {slide.translation && (
                   <div className="text-sm text-slate-400 mt-3 border-t border-slate-800 pt-3">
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
             <h2 className="text-3xl font-bold text-purple-400 mb-8 border-l-4 border-purple-500 pl-4">{slide.header}</h2>
             <div className="space-y-6">
                <div className="bg-purple-950/30 border border-purple-500/20 p-6 rounded-2xl relative overflow-hidden">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.top.icon}
                      <h3 className="text-xl font-bold text-purple-300">{slide.top.title}</h3>
                   </div>
                   <p className="text-sm text-purple-100/70 leading-relaxed">{slide.top.text}</p>
                </div>

                <div className="flex justify-center">
                    <div className="h-8 w-[1px] bg-slate-700"></div>
                </div>

                <div className="bg-rose-950/20 border border-rose-500/20 p-6 rounded-2xl">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.bottom.icon}
                      <h3 className="text-xl font-bold text-rose-300">{slide.bottom.title}</h3>
                   </div>
                   <p className="text-base text-rose-100/90 leading-relaxed">{slide.bottom.text}</p>
                </div>
             </div>
          </div>
        );

      case 'analogy':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <div className="flex justify-between items-end mb-8 border-b border-slate-800 pb-4">
               <h2 className="text-3xl font-bold text-purple-400">{slide.header}</h2>
               <span className="text-sm text-slate-500">{slide.subHeader}</span>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-cyan-950/30 border border-cyan-900/50 p-4 rounded-lg flex flex-col items-center text-center opacity-80">
                    <div className="mb-2 text-cyan-500">{slide.left.icon}</div>
                    <div className="font-bold text-sm text-cyan-300">{slide.left.title}</div>
                    <div className="text-xs text-cyan-600 mt-1">{slide.left.desc}</div>
                </div>
                <div className="flex items-center text-purple-500 font-bold">→</div>
                <div className="flex-1 bg-gradient-to-br from-rose-900/30 to-purple-900/30 border border-rose-500/40 p-4 rounded-lg flex flex-col items-center text-center shadow-[0_0_20px_rgba(244,63,94,0.15)]">
                    <div className="mb-2 text-rose-400">{slide.right.icon}</div>
                    <div className="font-bold text-sm text-rose-100">{slide.right.title}</div>
                    <div className="text-xs text-rose-300/80 mt-1">{slide.right.desc}</div>
                </div>
            </div>

            <div className="bg-slate-800/50 p-5 rounded-xl border-l-2 border-purple-500">
                <p className="text-base leading-7 text-slate-300 text-justify">
                    {slide.explanation}
                </p>
            </div>
          </div>
        );

      case 'list':
        return (
            <div className="flex-1 flex flex-col pt-4">
               <h2 className="text-3xl font-bold text-purple-400 mb-10 border-l-4 border-purple-500 pl-4">{slide.header}</h2>
               <div className="space-y-8">
                  {slide.items.map((item: any, idx: number) => (
                      <div key={idx} className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-700"></div>
                          <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-purple-500"></div>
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
                <h2 className="text-3xl font-bold text-purple-400 mb-8 text-center">{slide.header}</h2>
                <div className="flex flex-col gap-4">
                   {slide.cards.map((card: any, idx: number) => (
                       <div key={idx} className="group relative bg-[#0f0a14] p-6 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition-all duration-300">
                           <div className="absolute -top-3 left-6 bg-[#050308] px-2 text-xs font-mono text-slate-600 group-hover:text-purple-400 transition-colors">
                               Focus 0{idx + 1}
                           </div>
                           <h3 className="text-lg font-bold text-purple-100 mb-1">{card.title}</h3>
                           <p className="text-slate-400 text-sm leading-relaxed">{card.text}</p>
                       </div>
                   ))}
                </div>
             </div>
         );

      case 'warning':
          return (
              <div className="flex-1 flex flex-col pt-4">
                 <h2 className="text-3xl font-bold text-purple-400 mb-8 border-l-4 border-purple-500 pl-4">{slide.header}</h2>
                 <div className="space-y-6">
                    {slide.items.map((item: any, idx: number) => (
                        <div key={idx} className={`p-6 rounded-xl border ${item.type === 'alert' ? 'bg-cyan-950/20 border-cyan-500/30' : 'bg-slate-900 border-slate-700'}`}>
                            <div className="flex items-center gap-3 mb-3">
                                {item.type === 'alert' ? <Globe className="text-cyan-400" /> : <Brain className="text-purple-400" />}
                                <h3 className={`text-lg font-bold ${item.type === 'alert' ? 'text-cyan-300' : 'text-slate-200'}`}>{item.title}</h3>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                 </div>
                 <div className="mt-auto mb-8 text-center opacity-30 text-[10px] font-mono tracking-[0.5em] text-purple-500">
                     END OF ARCHIVE 037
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
        <div className={`w-full bg-[#050308] shadow-2xl border-4 border-slate-900 relative transition-all duration-500 ${
           isWide 
             ? 'aspect-[2.35/1] rounded-2xl p-2' 
             : 'aspect-[3/4] rounded-[3rem] p-3'
        }`}>
           <div className={`w-full h-full overflow-hidden bg-[#050308] ${isWide ? 'rounded-xl' : 'rounded-[2.2rem]'}`}>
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
          <span className="text-purple-400/70 font-mono text-sm min-w-[3ch] text-center">
            {currentSlide + 1}/{slides.length}
          </span>
          <button onClick={nextSlide} className="p-3 hover:bg-slate-800 rounded-full text-white transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="text-slate-600 text-xs text-center">
          {isWide ? '宽屏封面模式 (2.35:1)' : '图文卡片模式 (3:4)'}<br/>
          推荐使用系统截图工具保存图片
        </div>
      </div>
    </div>
  );
};

export default Archive037;