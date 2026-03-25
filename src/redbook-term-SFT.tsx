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
  VenetianMask, Filter, FileCheck2
} from 'lucide-react';

const Archive036 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      type: 'cover',
      badge: "概念",
      title: "SFT",
      subtitle: "指令微调，让 AI 从“复读机”变成“神助理”。",
      footer: "Serial No. 036 | AI黑话翻译局",
      visual: "sft-beam"
    },
    {
      id: 2,
      type: 'content',
      header: "身份与溯源",
      title: "Supervised Fine-Tuning",
      translation: "“有监督微调”",
      content: [
        { label: "核心身份", text: "后训练（Post-training）的第一道关键工序。" },
        { label: "作用", text: "它是将“预测下一个字”的能力，转化成“听懂指令”的能力的桥梁。" }
      ]
    },
    {
      id: 3,
      type: 'split',
      header: "双重定义",
      top: {
        title: "标准解释",
        text: "在高质量的“指令-回答”对（Prompt-Response pairs）数据集上对预训练模型进行训练。通过明确的正确答案告诉模型：听到这个要求时，该这样回答。",
        icon: <FileCheck2 className="w-6 h-6 text-blue-400" />
      },
      bottom: {
        title: "说人话",
        text: "“按标答改错”。原本的 AI 像个醉汉，问“你会写诗吗”，它答“你会写诗吗，我也会”。SFT 就是拿标准试卷给它看：“瞧，你应该回答‘会，请听我吟诵...’”。",
        icon: <MessageSquare className="w-6 h-6 text-slate-300" />
      }
    },
    {
      id: 4,
      type: 'analogy',
      header: "生活类比",
      subHeader: "烹饪联动 🍳",
      left: { title: "乱背菜谱学徒", desc: "预训练模型", icon: <BookOpen size={24} /> },
      right: { title: "按单出菜厨师", desc: "SFT 微调后", icon: <ChefHat size={24} /> },
      explanation: "预训练学徒记住了所有食材搭配，但不懂“服务”。你说“我饿了”，他会跟你讨论“饿”的演变。SFT 阶段，师傅给他一千张真实订单和标准菜。告诉他：当客人说“我饿了”，你的标准动作是“递上菜单”。SFT 不增加新知识，它只是在教 AI “规矩”和“格式”。"
    },
    {
      id: 5,
      type: 'list',
      header: "为什么重要",
      items: [
        { title: "激活能力", text: "释放预训练中隐藏的知识，让 AI 变得好用、听话、懂人情世故。", icon: <Zap className="text-blue-400" /> },
        { title: "控制风格", text: "无论是想要专业严谨还是活泼幽默，AI 的“人设”都是在 SFT 阶段定型的。", icon: <Palette className="text-slate-300" /> }
      ]
    },
    {
      id: 6,
      type: 'cards',
      header: "应该怎么看",
      cards: [
        { title: "数据质量胜过数量", text: "一千条高质量的“金牌指令”比一百万条平庸的聊天记录更有用（Less is More）。" }
      ]
    },
    {
      id: 7,
      type: 'warning',
      header: "注意与反思",
      items: [
        { type: 'alert', title: "注意：灾难性遗忘", text: "如果 SFT 训练过猛，AI 可能会变得只会应付考试，而失去了原本广博的“灵性”。" },
        { type: 'thought', title: "反思：预设的剧本", text: "如果 AI 的所有回答都是被“标准答案”训练出来的，那它表现出的个性，究竟是灵魂的萌芽，还是人类预设的剧本？" }
      ]
    },
    {
      id: 8,
      type: 'wide-cover', // 宽屏封面模式
      badge: "公众号封面",
      title: "SFT",
      subtitle: "定义 AI 的职业素养",
      footer: "Serial No. 036 | AI黑话翻译局",
      visual: "sft-beam"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  
  const isWide = slides[currentSlide].type === 'wide-cover';

  // Common Layout Wrapper
  const CardWrapper = ({ children, index, badge, isWideMode }: { children: React.ReactNode, index: number, badge?: string, isWideMode?: boolean }) => (
    <div className={`w-full h-full bg-[#030816] text-white overflow-hidden relative font-sans flex flex-col ${isWideMode ? 'justify-center' : 'items-center'} shadow-2xl`}>
      {/* Background Effects - Deep Blue / Slate */}
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-slate-800/30 blur-[100px] rounded-full"></div>
      
      {/* Grid Pattern */}
      <div className="absolute w-full h-full opacity-[0.03]" style={{ 
        backgroundImage: 'linear-gradient(rgba(96, 165, 250, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96, 165, 250, 0.5) 1px, transparent 1px)', 
        backgroundSize: '30px 30px' 
      }}></div>
      
      {/* Decoration Lines */}
      <div className="absolute top-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent left-1/2 -translate-x-1/2 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
      <div className="absolute bottom-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-slate-500/50 to-transparent left-1/2 -translate-x-1/2"></div>

      {/* Dynamic Badge */}
      {badge && (
        <div className="absolute top-8 right-0 z-30">
          <div className="flex items-center gap-1 pl-3 pr-2 py-1.5 rounded-l-full font-bold text-xs tracking-widest shadow-lg bg-blue-500 text-[#030816] shadow-blue-500/30">
            <Tag size={10} className="text-blue-950" fill="currentColor" />
            {badge}
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className={`w-full h-full z-10 flex flex-col relative ${isWideMode ? 'p-12' : 'p-8'}`}>
        {/* Top Label */}
        <div className={`flex justify-between items-center text-[10px] text-slate-500 tracking-widest uppercase ${isWideMode ? 'absolute top-8 left-12 right-12' : 'mb-6'}`}>
          <span>AI Jargon Translation Bureau</span>
          <span className={index === 0 || index === 7 ? 'opacity-0' : 'opacity-100'}>No. 036</span>
        </div>

        {children}

        {/* Page Indicator */}
        <div className="absolute bottom-3 left-0 w-full flex justify-center space-x-1 z-50">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-blue-500' : 'w-1 bg-slate-800'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVisuals = () => (
    <div className="relative z-10 flex items-center justify-center h-56 w-full">
        
        {/* Left: The Chaotic Base Model */}
        <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center z-10">
           <div className="absolute inset-0 bg-slate-700/20 blur-xl rounded-full animate-pulse"></div>
           <Cloud size={48} className="text-slate-400 absolute opacity-50" strokeWidth={1} />
           
           {/* Chaotic text fragments */}
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="absolute top-2 left-0 text-[8px] font-mono text-slate-500 animate-bounce">Hello</span>
              <span className="absolute top-4 right-2 text-[6px] font-mono text-slate-400 animate-ping">Word</span>
              <span className="absolute bottom-4 left-4 text-[10px] font-mono text-slate-600 animate-[bounce_2s_infinite]">The</span>
              <span className="absolute bottom-0 right-4 text-[8px] font-mono text-slate-500 animate-pulse">And</span>
           </div>
        </div>

        {/* Center: The SFT Instruction Beam */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-8 flex items-center justify-center z-20">
           {/* Connecting Line */}
           <div className="absolute w-full h-[2px] bg-slate-800"></div>
           {/* Flowing Laser/Beam */}
           <div className="absolute w-1/2 h-[4px] bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,1)] rounded-full animate-[slideRight_2s_ease-in-out_infinite]"></div>
           {/* Instruction Tag */}
           <div className="absolute -top-4 bg-blue-900/80 border border-blue-500/50 px-2 py-0.5 rounded text-[8px] font-mono text-blue-200 tracking-widest backdrop-blur-sm">
              SUPERVISED_DATA
           </div>
        </div>

        {/* Right: The Structured Assistant */}
        <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-24 h-24 flex items-center justify-center z-10">
           <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full animate-pulse delay-150"></div>
           
           {/* Neat Checklist & Bot */}
           <div className="relative bg-slate-900 border border-blue-500/50 p-3 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.3)] flex flex-col items-center">
              <Bot size={24} className="text-blue-400 mb-2" strokeWidth={1.5} />
              <div className="w-full flex flex-col gap-1">
                 <div className="w-full h-1 bg-blue-500/80 rounded-full"></div>
                 <div className="w-3/4 h-1 bg-blue-500/50 rounded-full"></div>
                 <div className="w-1/2 h-1 bg-blue-500/30 rounded-full"></div>
              </div>
           </div>
           <div className="absolute -bottom-6 text-[8px] font-mono text-blue-300 tracking-widest">ASSISTANT</div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slideRight {
            0% { left: -10%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { left: 60%; opacity: 0; }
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

            <h1 className="text-6xl font-bold mb-4 tracking-tighter leading-tight text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.4)] whitespace-nowrap">
              SFT
            </h1>
            
            <p className="text-sm sm:text-base text-slate-300 font-light tracking-widest border-t border-b border-blue-900/50 py-3 px-4 bg-blue-950/20 whitespace-nowrap">
              {slide.subtitle}
            </p>
            
            <div className="mt-12 text-xs text-blue-500/70 font-mono flex items-center gap-2">
              <Fingerprint size={12} />
              {slide.footer}
            </div>
          </div>
        );

      case 'wide-cover':
        return (
          <div className="flex-1 flex flex-row items-center justify-between h-full pt-6 relative">
             {/* Left: Chaotic Data Cloud */}
             <div className="w-[30%] h-full flex flex-col justify-center items-center relative border-r border-blue-900/30">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/20 to-transparent"></div>
                <div className="relative w-full h-48 flex items-center justify-center opacity-40">
                   {[...Array(20)].map((_, i) => (
                      <div key={i} className="absolute text-slate-500 font-mono text-[10px] animate-pulse"
                           style={{ 
                             top: `${Math.random() * 100}%`, 
                             left: `${Math.random() * 100}%`,
                             animationDelay: `${Math.random() * 2}s`
                           }}>
                         {Math.random() > 0.5 ? '{tok}' : '[mask]'}
                      </div>
                   ))}
                   <Cloud size={80} className="text-slate-600 blur-[2px]" strokeWidth={1} />
                </div>
                <div className="absolute bottom-10 font-mono text-[10px] text-slate-500 tracking-widest">
                   BASE_MODEL
                </div>
             </div>

             {/* Center: Title + Beam */}
             <div className="flex-1 flex flex-col justify-center text-center z-20 px-8 relative">
                {/* Horizontal Beam crossing behind title */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-blue-500/30 -z-10"></div>
                <div className="absolute top-1/2 left-0 w-[50%] h-[2px] bg-blue-400 shadow-[0_0_20px_rgba(59,130,246,1)] -z-10 animate-[slideRight_3s_ease-in-out_infinite]"></div>
                
                <div className="flex items-center justify-center gap-2 mb-4 opacity-70">
                   <Fingerprint size={14} className="text-blue-500"/>
                   <span className="text-sm text-blue-500 font-mono tracking-[0.2em]">SERIAL NO. 036</span>
                </div>
                
                <h1 className="text-8xl font-bold text-white tracking-tighter mb-4 leading-none drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] whitespace-nowrap">
                  SFT
                </h1>
                
                <div className="inline-block bg-[#030816] px-4 py-2 border border-blue-500/30 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                  <span className="text-2xl font-light tracking-wide text-blue-200 whitespace-nowrap">
                    定义 AI 的职业素养
                  </span>
                </div>
             </div>

             {/* Right: Structured Assistant */}
             <div className="w-[30%] h-full flex flex-col justify-center items-center relative border-l border-blue-900/30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-l from-blue-950/20 to-transparent"></div>
                <div className="w-full px-8 flex flex-col gap-4 relative z-10 opacity-80">
                   <div className="w-full bg-slate-800/80 border border-blue-500/50 p-4 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                      <div className="flex items-center gap-2 mb-3">
                         <ListChecks size={16} className="text-blue-400" />
                         <span className="text-xs font-mono text-blue-300">FORMATTED_OUTPUT</span>
                      </div>
                      <div className="w-full h-2 bg-blue-500/80 rounded-full mb-2"></div>
                      <div className="w-3/4 h-2 bg-blue-500/50 rounded-full mb-2"></div>
                      <div className="w-1/2 h-2 bg-blue-500/30 rounded-full"></div>
                   </div>
                </div>
                <div className="absolute bottom-10 font-mono text-[10px] text-blue-500 tracking-widest">
                   FINE_TUNED
                </div>
             </div>
          </div>
        );

      case 'content':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <h2 className="text-3xl font-bold text-blue-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
            <div className="flex-1 space-y-8">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                 <div className="text-xs text-slate-400 mb-2 uppercase tracking-wider">Term</div>
                 <div className="text-3xl font-bold text-white mb-2 leading-tight font-serif italic">{slide.title}</div>
                 {slide.translation && (
                   <div className="text-sm text-blue-200/80 mt-3 border-t border-white/10 pt-3">
                     {slide.translation}
                   </div>
                 )}
              </div>
              
              {slide.content.map((item: any, idx: number) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-sm text-blue-400 font-mono uppercase border-b border-slate-800 pb-1 w-fit">{item.label}</h3>
                  <p className="text-lg leading-relaxed text-slate-300 font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'split':
        return (
          <div className="flex-1 flex flex-col pt-4">
             <h2 className="text-3xl font-bold text-blue-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
             <div className="space-y-6">
                <div className="bg-blue-950/30 border border-blue-500/20 p-6 rounded-2xl relative overflow-hidden">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.top.icon}
                      <h3 className="text-xl font-bold text-blue-200">{slide.top.title}</h3>
                   </div>
                   <p className="text-sm text-blue-100/70 leading-relaxed">{slide.top.text}</p>
                </div>

                <div className="flex justify-center">
                    <div className="h-8 w-[1px] bg-slate-700"></div>
                </div>

                <div className="bg-slate-900/50 border border-slate-700 p-6 rounded-2xl">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.bottom.icon}
                      <h3 className="text-xl font-bold text-white">{slide.bottom.title}</h3>
                   </div>
                   <p className="text-base text-slate-300 leading-relaxed">{slide.bottom.text}</p>
                </div>
             </div>
          </div>
        );

      case 'analogy':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <div className="flex justify-between items-end mb-8 border-b border-slate-800 pb-4">
               <h2 className="text-3xl font-bold text-blue-400">{slide.header}</h2>
               <span className="text-sm text-slate-500">{slide.subHeader}</span>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-slate-900 border border-slate-800 p-4 rounded-lg flex flex-col items-center text-center opacity-70">
                    <div className="mb-2 text-slate-500">{slide.left.icon}</div>
                    <div className="font-bold text-sm text-slate-400">{slide.left.title}</div>
                    <div className="text-xs text-slate-600 mt-1">{slide.left.desc}</div>
                </div>
                <div className="flex items-center text-blue-500 font-bold">→</div>
                <div className="flex-1 bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg flex flex-col items-center text-center shadow-[0_0_20px_rgba(59,130,246,0.15)]">
                    <div className="mb-2 text-blue-400">{slide.right.icon}</div>
                    <div className="font-bold text-sm text-blue-100">{slide.right.title}</div>
                    <div className="text-xs text-blue-400/60 mt-1">{slide.right.desc}</div>
                </div>
            </div>

            <div className="bg-white/5 p-5 rounded-xl border-l-2 border-blue-500">
                <p className="text-base leading-7 text-slate-300 text-justify">
                    {slide.explanation}
                </p>
            </div>
          </div>
        );

      case 'list':
        return (
            <div className="flex-1 flex flex-col pt-4">
               <h2 className="text-3xl font-bold text-blue-400 mb-10 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
               <div className="space-y-8">
                  {slide.items.map((item: any, idx: number) => (
                      <div key={idx} className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-800"></div>
                          <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-blue-500"></div>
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
                <h2 className="text-3xl font-bold text-blue-400 mb-8 text-center">{slide.header}</h2>
                <div className="flex flex-col gap-4">
                   {slide.cards.map((card: any, idx: number) => (
                       <div key={idx} className="group relative bg-[#060d1f] p-6 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-all duration-300">
                           <div className="absolute -top-3 left-6 bg-[#030816] px-2 text-xs font-mono text-slate-500 group-hover:text-blue-400 transition-colors">
                               Focus 0{idx + 1}
                           </div>
                           <h3 className="text-lg font-bold text-blue-100 mb-1">{card.title}</h3>
                           <p className="text-slate-400 text-sm leading-relaxed">{card.text}</p>
                       </div>
                   ))}
                </div>
             </div>
         );

      case 'warning':
          return (
              <div className="flex-1 flex flex-col pt-4">
                 <h2 className="text-3xl font-bold text-blue-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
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
                 <div className="mt-auto mb-8 text-center opacity-30 text-[10px] font-mono tracking-[0.5em] text-blue-500">
                     END OF ARCHIVE 036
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
        <div className={`w-full bg-[#030816] shadow-2xl border-4 border-slate-900 relative transition-all duration-500 ${
           isWide 
             ? 'aspect-[2.35/1] rounded-2xl p-2' 
             : 'aspect-[3/4] rounded-[3rem] p-3'
        }`}>
           <div className={`w-full h-full overflow-hidden bg-[#030816] ${isWide ? 'rounded-xl' : 'rounded-[2.2rem]'}`}>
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
          <span className="text-blue-400/70 font-mono text-sm min-w-[3ch] text-center">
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

export default Archive036;