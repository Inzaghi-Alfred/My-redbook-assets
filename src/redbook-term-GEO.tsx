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
  VenetianMask, Filter, FileCheck2, HeartHandshake, GitCompare, Megaphone
} from 'lucide-react';

const Archive038 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      type: 'cover',
      badge: "趋势",
      title: "GEO",
      subtitle: "别再死磕 SEO 了，未来是“AI 推荐”的天下。",
      footer: "Serial No. 038 | AI黑话翻译局",
      visual: "geo-search"
    },
    {
      id: 2,
      type: 'content',
      header: "身份与溯源",
      title: "Generative Engine Optimization",
      translation: "“生成式引擎优化”",
      content: [
        { label: "核心身份", text: "AI 搜索时代诞生的全新营销与生存法则。" },
        { label: "出处", text: "随着 Perplexity、SearchGPT 和文小言等生成式 AI 搜索工具的迅速崛起而被广泛提出。" }
      ]
    },
    {
      id: 3,
      type: 'split',
      header: "双重定义",
      top: {
        title: "标准解释",
        text: "通过优化内容结构、事实密度和引用来源，提高品牌或内容在生成式 AI（如 GPT-4o, Claude）回答中的出现频率和推荐权重的过程。",
        icon: <Search className="w-6 h-6 text-blue-400" />
      },
      bottom: {
        title: "说人话",
        text: "“喂饱 AI，让它夸你”。以前你是取悦搜索引擎算法，现在你要让 AI 觉得你的内容最有道理、最权威。当别人问“哪家咖啡好喝”时，AI 总结的第一个答案就是你。",
        icon: <MessageSquare className="w-6 h-6 text-emerald-400" />
      }
    },
    {
      id: 4,
      type: 'analogy',
      header: "生活类比",
      subHeader: "烹饪联动 🍳",
      left: { title: "菜市场大招牌", desc: "SEO 逻辑", icon: <LayoutTemplate size={24} /> },
      right: { title: "大厨信赖配方", desc: "GEO 逻辑", icon: <ChefHat size={24} /> },
      explanation: "SEO 像是在菜市场门口挂个巨大的横幅，只要人经过就能看到你，但买不买不一定。GEO 像是你把食材的产地、口感、营养数据写得清清楚楚，让那个正在写满汉全席食谱的大厨（AI）觉得：“嗯，选这家食材，我的菜谱才完美”。SEO 争的是位置，GEO 争的是信任。"
    },
    {
      id: 5,
      type: 'list',
      header: "为什么重要",
      items: [
        { title: "流量入口迁移", text: "越来越多的人直接问 AI 获取答案，而不是翻页看密密麻麻的搜索结果链接。", icon: <TrendingUp className="text-emerald-400" /> },
        { title: "高度信任背书", text: "AI 推荐给用户的感觉更像是“专家专属建议”，这种对话式的安利，转化率远高于传统广告。", icon: <ShieldCheck className="text-blue-300" /> }
      ]
    },
    {
      id: 6,
      type: 'cards',
      header: "应该怎么看",
      cards: [
        { title: "事实胜过雄辩", text: "GEO 不欢迎空洞的口号和吸睛标题党，它更欢迎扎实的数据、可靠的引用和清晰的逻辑框架。" }
      ]
    },
    {
      id: 7,
      type: 'warning',
      header: "注意与反思",
      items: [
        { type: 'alert', title: "注意：投喂风险", text: "如果为了 GEO 制造大量虚假事实，一旦被 AI 识别为误导数据，可能会被永久封杀进“数字冷宫”。" },
        { type: 'thought', title: "反思：公文的荒原", text: "当万千品牌都在为了 GEO 调整语言风格，网络上的文字是否会变得越来越像 AI 喜欢的“标准化公文”，而失去了人类的独特灵性？" }
      ]
    },
    {
      id: 8,
      type: 'wide-cover', 
      badge: "公众号封面",
      title: "GEO",
      subtitle: "AI 搜索时代的流量博弈",
      footer: "Serial No. 038 | AI黑话翻译局",
      visual: "geo-search"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  
  const isWide = slides[currentSlide].type === 'wide-cover';

  // Common Layout Wrapper
  const CardWrapper = ({ children, index, badge, isWideMode }: { children: React.ReactNode, index: number, badge?: string, isWideMode?: boolean }) => (
    <div className={`w-full h-full bg-[#050a0f] text-white overflow-hidden relative font-sans flex flex-col ${isWideMode ? 'justify-center' : 'items-center'} shadow-2xl`}>
      {/* Background Effects - Deep Navy with Blue to Emerald transition */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-900/10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-emerald-900/10 blur-[100px] rounded-full"></div>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute w-full h-full opacity-[0.03]" style={{ 
        backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.5) 1px, transparent 1px)', 
        backgroundSize: '40px 40px' 
      }}></div>
      
      {/* Decoration Lines */}
      <div className="absolute top-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent left-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-6 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent left-1/2 -translate-x-1/2"></div>

      {/* Dynamic Badge */}
      {badge && (
        <div className="absolute top-8 right-0 z-30">
          <div className="flex items-center gap-1 pl-3 pr-2 py-1.5 rounded-l-full font-bold text-xs tracking-widest shadow-lg bg-emerald-400 text-[#050a0f] shadow-emerald-400/30">
            <Tag size={10} className="text-[#050a0f]" fill="currentColor" />
            {badge}
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className={`w-full h-full z-10 flex flex-col relative ${isWideMode ? 'p-12' : 'p-8'}`}>
        {/* Top Label */}
        <div className={`flex justify-between items-center text-[10px] text-blue-500/50 tracking-widest uppercase ${isWideMode ? 'absolute top-8 left-12 right-12' : 'mb-6'}`}>
          <span>AI Jargon Translation Bureau</span>
          <span className={index === 0 || index === 7 ? 'opacity-0' : 'opacity-100'}>No. 038</span>
        </div>

        {children}

        {/* Page Indicator */}
        <div className="absolute bottom-3 left-0 w-full flex justify-center space-x-1 z-50">
          {slides.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-emerald-400' : 'w-1 bg-slate-800'}`}></div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVisuals = () => (
    <div className="relative z-10 flex items-center justify-center h-56 w-full max-w-[280px] mx-auto">
        <div className="relative w-full h-full flex flex-col items-center justify-center">
            
            {/* Top: Traditional Search Box (Fading out) */}
            <div className="w-48 h-8 border border-blue-500/30 rounded-full flex items-center px-3 mb-2 opacity-40 bg-blue-950/20 backdrop-blur-sm relative overflow-hidden">
               <Search size={14} className="text-blue-400/50 mr-2" />
               <div className="w-20 h-1 bg-blue-500/20 rounded-full"></div>
               {/* Scanning light in search box */}
               <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent animate-[slideRight_3s_infinite]"></div>
            </div>

            {/* Connecting Flow (Data transforming) */}
            <div className="flex flex-col items-center gap-1 my-2 opacity-80">
               <div className="w-[2px] h-2 bg-blue-500/40"></div>
               <div className="w-[2px] h-2 bg-gradient-to-b from-blue-500/60 to-emerald-400/60"></div>
               <div className="w-[2px] h-2 bg-emerald-400/80 animate-pulse"></div>
            </div>

            {/* Bottom: Generative AI Answer Bubble (Glowing) */}
            <div className="relative w-56 bg-emerald-950/40 border border-emerald-500/50 p-4 rounded-2xl rounded-tl-sm flex flex-col shadow-[0_0_30px_rgba(16,185,129,0.2)] backdrop-blur-md">
               <div className="flex items-center mb-3">
                  <Sparkles size={16} className="text-emerald-400 mr-2 animate-spin-slow" />
                  <div className="w-16 h-1.5 bg-emerald-400/30 rounded-full"></div>
               </div>
               <div className="flex flex-col gap-2 pl-6">
                  <div className="w-full h-1 bg-slate-600/50 rounded-full"></div>
                  {/* Highlighted Brand/Result in the AI response */}
                  <div className="w-3/4 h-2 bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)] rounded-full animate-pulse"></div>
                  <div className="w-5/6 h-1 bg-slate-600/50 rounded-full"></div>
               </div>
            </div>

            {/* Background Neural Network Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none -z-10"></div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slideRight {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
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

            <h1 className="text-6xl font-bold mb-4 tracking-tighter leading-tight text-white drop-shadow-[0_0_15px_rgba(16,185,129,0.4)] whitespace-nowrap">
              GEO
            </h1>
            
            <p className="text-xs sm:text-sm text-emerald-100/90 font-light tracking-widest border-t border-b border-emerald-800/50 py-3 px-2 bg-emerald-900/20 whitespace-nowrap">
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
             {/* Left: Starry/Network Connection Visuals */}
             <div className="w-[45%] h-full flex flex-col justify-center items-center relative pl-8">
                <div className="scale-125 relative">
                   {renderVisuals()}
                   {/* Extra Wide Decorations */}
                   <div className="absolute top-[-20px] left-[-10px] text-blue-400 opacity-30 animate-pulse"><Search size={24} /></div>
                   <div className="absolute bottom-[-10px] right-[-10px] text-emerald-400 opacity-40 animate-bounce"><TrendingUp size={24} /></div>
                </div>
             </div>

             {/* Right: Text */}
             <div className="flex-1 flex flex-col justify-center text-left z-20 pl-8 pr-12 relative">
                <div className="flex items-center gap-2 mb-6 opacity-70">
                   <Fingerprint size={14} className="text-emerald-400"/>
                   <span className="text-sm text-emerald-400 font-mono tracking-[0.2em]">SERIAL NO. 038</span>
                </div>
                
                <h1 className="text-8xl font-bold text-white tracking-tighter mb-6 leading-none drop-shadow-[0_0_20px_rgba(16,185,129,0.3)] whitespace-nowrap">
                  GEO
                </h1>
                
                <div className="inline-block border-l-4 border-emerald-400 pl-6 py-2 bg-gradient-to-r from-blue-900/40 to-transparent rounded-r-lg">
                  <span className="text-3xl font-light tracking-wide text-emerald-100 whitespace-nowrap">
                    AI 搜索时代的流量博弈
                  </span>
                </div>
             </div>
          </div>
        );

      case 'content':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <h2 className="text-3xl font-bold text-emerald-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
            <div className="flex-1 space-y-8">
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                 <div className="text-xs text-blue-400 mb-2 uppercase tracking-wider">Term</div>
                 <div className="text-3xl font-bold text-white mb-2 leading-tight font-serif italic">{slide.title}</div>
                 {slide.translation && (
                   <div className="text-sm text-slate-400 mt-3 border-t border-slate-800 pt-3">
                     {slide.translation}
                   </div>
                 )}
              </div>
              
              {slide.content.map((item: any, idx: number) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-sm text-emerald-400 font-mono uppercase border-b border-slate-800 pb-1 w-fit">{item.label}</h3>
                  <p className="text-lg leading-relaxed text-slate-300 font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'split':
        return (
          <div className="flex-1 flex flex-col pt-4">
             <h2 className="text-3xl font-bold text-emerald-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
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

                <div className="bg-emerald-950/20 border border-emerald-500/20 p-6 rounded-2xl">
                   <div className="flex items-center gap-3 mb-3">
                      {slide.bottom.icon}
                      <h3 className="text-xl font-bold text-emerald-300">{slide.bottom.title}</h3>
                   </div>
                   <p className="text-base text-emerald-50 leading-relaxed">{slide.bottom.text}</p>
                </div>
             </div>
          </div>
        );

      case 'analogy':
        return (
          <div className="flex-1 flex flex-col pt-4">
            <div className="flex justify-between items-end mb-8 border-b border-slate-800 pb-4">
               <h2 className="text-3xl font-bold text-emerald-400">{slide.header}</h2>
               <span className="text-sm text-slate-500">{slide.subHeader}</span>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-blue-950/30 border border-blue-900/50 p-4 rounded-lg flex flex-col items-center text-center opacity-80">
                    <div className="mb-2 text-blue-500">{slide.left.icon}</div>
                    <div className="font-bold text-sm text-blue-300">{slide.left.title}</div>
                    <div className="text-xs text-blue-600 mt-1">{slide.left.desc}</div>
                </div>
                <div className="flex items-center text-emerald-500 font-bold">→</div>
                <div className="flex-1 bg-gradient-to-br from-emerald-900/30 to-blue-900/30 border border-emerald-500/40 p-4 rounded-lg flex flex-col items-center text-center shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                    <div className="mb-2 text-emerald-400">{slide.right.icon}</div>
                    <div className="font-bold text-sm text-emerald-100">{slide.right.title}</div>
                    <div className="text-xs text-emerald-300/80 mt-1">{slide.right.desc}</div>
                </div>
            </div>

            <div className="bg-slate-800/50 p-5 rounded-xl border-l-2 border-emerald-500">
                <p className="text-base leading-7 text-slate-300 text-justify">
                    {slide.explanation}
                </p>
            </div>
          </div>
        );

      case 'list':
        return (
            <div className="flex-1 flex flex-col pt-4">
               <h2 className="text-3xl font-bold text-emerald-400 mb-10 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
               <div className="space-y-8">
                  {slide.items.map((item: any, idx: number) => (
                      <div key={idx} className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-700"></div>
                          <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-emerald-500"></div>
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
                <h2 className="text-3xl font-bold text-emerald-400 mb-8 text-center">{slide.header}</h2>
                <div className="flex flex-col gap-4">
                   {slide.cards.map((card: any, idx: number) => (
                       <div key={idx} className="group relative bg-[#0a0f16] p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-all duration-300">
                           <div className="absolute -top-3 left-6 bg-[#050a0f] px-2 text-xs font-mono text-slate-500 group-hover:text-emerald-400 transition-colors">
                               Focus 0{idx + 1}
                           </div>
                           <h3 className="text-lg font-bold text-emerald-100 mb-1">{card.title}</h3>
                           <p className="text-slate-400 text-sm leading-relaxed">{card.text}</p>
                       </div>
                   ))}
                </div>
             </div>
         );

      case 'warning':
          return (
              <div className="flex-1 flex flex-col pt-4">
                 <h2 className="text-3xl font-bold text-emerald-400 mb-8 border-l-4 border-blue-500 pl-4">{slide.header}</h2>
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
                 <div className="mt-auto mb-8 text-center opacity-30 text-[10px] font-mono tracking-[0.5em] text-emerald-500">
                     END OF ARCHIVE 038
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
        <div className={`w-full bg-[#050a0f] shadow-2xl border-4 border-slate-900 relative transition-all duration-500 ${
           isWide 
             ? 'aspect-[2.35/1] rounded-2xl p-2' 
             : 'aspect-[3/4] rounded-[3rem] p-3'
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
          <span className="text-emerald-400/70 font-mono text-sm min-w-[3ch] text-center">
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

export default Archive038;