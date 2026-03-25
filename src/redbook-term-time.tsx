import React, { useState, useEffect } from 'react';
import { 
  Fingerprint, 
  Tag, 
  Rocket,
  Users,
  Activity,
  TrendingUp,
  ShieldAlert,
  Hourglass,
  Coins,
  CircleDollarSign,
  Banknote,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const CHAPTERS = [
  {
    id: 'cover',
    title: 'WEALTH TRUTH MANUAL',
    mainText: '时间',
    desc: '时间到底是财富的\n朋友还是敌人？',
    serial: '04',
    themeColor: 'cyan',
    icon: <Hourglass />,
    status: 'Analysis: Active',
    showWealthIcons: true
  },
  {
    id: 'capital',
    title: 'THE INITIAL EQUITY',
    mainText: '原始股',
    desc: '别哭穷，你手里攥着\n最雄厚的“时间头寸”',
    serial: '04',
    themeColor: 'cyan',
    icon: <Rocket />,
    status: 'Market: Open'
  },
  {
    id: 'model',
    title: 'TRADING MODEL',
    mainText: '零售or批发',
    desc: '你是时间的“零售商”\n还是“批发商”？',
    serial: '04',
    themeColor: 'amber',
    icon: <Users />,
    status: 'System: Scaling'
  },
  {
    id: 'density',
    title: 'TIME RELATIVITY',
    mainText: '相对论',
    desc: '当你感觉时间快了\n你正在被收割',
    serial: '04',
    themeColor: 'fuchsia',
    icon: <Activity />,
    status: 'Density: High'
  },
  {
    id: 'flow',
    title: 'WEALTH FLOW',
    mainText: '消费or投资',
    desc: '消费时间 vs 投资时间\n你在做资产还是负债？',
    serial: '04',
    themeColor: 'emerald',
    icon: <TrendingUp />,
    status: 'Flow: Incoming'
  },
  {
    id: 'friend',
    title: 'ULTIMATE CHOICE',
    mainText: '抉择',
    desc: '拿回时间主权后\n你才真正拥有了生命',
    serial: '04',
    themeColor: 'blue',
    icon: <ShieldAlert />,
    status: 'Logic: Verified'
  },
  {
    id: 'wechat_cover',
    title: 'OFFICIAL ACCOUNT COVER',
    mainText: '时间真相',
    desc: '深度拆解：时间到底是财富的\n朋友还是敌人？',
    serial: '04',
    themeColor: 'cyan',
    icon: <Hourglass />,
    status: 'Format: Wide 2.35:1',
    showWealthIcons: true,
    isWide: true
  }
];

const App = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const current = CHAPTERS[currentIdx];

  const colorConfig = {
    cyan: 'from-cyan-400 to-blue-600',
    amber: 'from-amber-400 to-orange-600',
    fuchsia: 'from-fuchsia-400 to-purple-600',
    emerald: 'from-emerald-400 to-teal-600',
    blue: 'from-blue-400 to-indigo-600'
  };

  const textColors = {
    cyan: 'text-cyan-400',
    amber: 'text-amber-400',
    fuchsia: 'text-fuchsia-400',
    emerald: 'text-emerald-400',
    blue: 'text-blue-400'
  };

  const bgGlows = {
    cyan: 'bg-cyan-600/20',
    amber: 'bg-amber-600/20',
    fuchsia: 'bg-fuchsia-600/20',
    emerald: 'bg-emerald-600/20',
    blue: 'bg-blue-600/20'
  };

  const nextSlide = () => setCurrentIdx((prev) => (prev + 1) % CHAPTERS.length);
  const prevSlide = () => setCurrentIdx((prev) => (prev - 1 + CHAPTERS.length) % CHAPTERS.length);

  // 绑定键盘左右键
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center relative p-4 overflow-hidden font-sans">
      
      {/* 背景氛围灯 */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#1e1b4b_0%,#020617_100%)]"></div>
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ${bgGlows[current.themeColor]} rounded-full blur-[120px] opacity-40 transition-colors duration-700`}></div>

      {/* 外部页码指示器 */}
      <div className="z-20 mb-6 flex flex-col items-center">
        <div className="px-4 py-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
          <span className="text-white/40 text-[10px] font-black tracking-widest uppercase">
            Page <span className="text-white text-sm">{String(currentIdx + 1).padStart(2, '0')}</span> / {String(CHAPTERS.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* 导航主区域 */}
      <div className="relative flex items-center justify-center w-full max-w-6xl">
        
        {/* 外部左箭头 */}
        <button 
          onClick={prevSlide}
          className="hidden md:flex absolute -left-16 lg:-left-24 z-30 p-4 text-white/20 hover:text-white transition-all hover:scale-125 group"
        >
          <ChevronLeft size={48} strokeWidth={1} className="group-hover:drop-shadow-[0_0_8px_white]" />
        </button>

        {/* 海报主体 */}
        <div 
          className={`
            relative z-10 bg-[#020617]/90 border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] flex overflow-hidden rounded-[2.5rem] transition-all duration-500
            ${current.isWide ? 'w-full max-w-[900px] aspect-[2.35/1] flex-row items-center p-12' : 'w-full max-w-[400px] aspect-[9/16] flex-col items-center justify-between p-8'}
          `}
        >
          
          {/* 1. 顶部栏 (宽屏模式下绝对定位) */}
          <div className={`${current.isWide ? 'absolute top-8 left-12 right-12' : 'w-full mb-4'} flex justify-between items-start z-20`}>
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2 text-[10px] font-black tracking-widest uppercase">
                <div className={`w-1.5 h-6 bg-gradient-to-b ${colorConfig[current.themeColor]}`}></div>
                <span className={textColors[current.themeColor]}>Wealth Truth Manual</span>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-md px-3 py-1 rounded-md flex items-center space-x-1 border border-white/10">
              <Tag size={10} className={`${textColors[current.themeColor]} fill-current`} />
              <span className={`text-[10px] ${textColors[current.themeColor]} font-black`}>概念</span>
            </div>
          </div>

          {/* 2. 核心视觉区 */}
          <div className={`relative flex-grow flex items-center justify-center ${current.isWide ? 'w-1/3 h-full' : 'w-full'}`}>
            {/* 动态扫描框 */}
            <div className={`absolute ${current.isWide ? 'w-48 h-48' : 'w-60 h-60'} border ${textColors[current.themeColor].replace('text', 'border')}/30 rotate-12 flex items-center justify-center`}>
              <div className={`absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 ${textColors[current.themeColor].replace('text', 'border')}`}></div>
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 ${textColors[current.themeColor].replace('text', 'border')} opacity-50`}></div>
              <div className="absolute -top-8 left-0 bg-white/5 border border-white/10 px-2 py-0.5">
                <span className={`text-[8px] ${textColors[current.themeColor]} font-bold uppercase tracking-tighter italic`}>{current.status}</span>
              </div>
            </div>

            {/* 图标装饰 */}
            {current.showWealthIcons && (
              <>
                <div className={`absolute ${current.isWide ? 'top-0 right-0' : 'top-10 right-10'} animate-bounce`}>
                  <Coins size={32} className="text-amber-400 opacity-60 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                </div>
                <div className={`absolute ${current.isWide ? 'bottom-0 left-0' : 'bottom-10 left-8'} animate-bounce delay-300`}>
                  <CircleDollarSign size={40} className="text-amber-300 opacity-40 drop-shadow-[0_0_15px_rgba(245,158,11,0.4)]" />
                </div>
              </>
            )}

            {/* 中心主图标 */}
            <div className="relative z-20 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              {React.cloneElement(current.icon, { size: current.isWide ? 100 : 130, strokeWidth: 1 })}
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-20 bg-gradient-to-b ${colorConfig[current.themeColor]} to-transparent animate-pulse`}></div>
            </div>
          </div>

          {/* 3 & 4. 标题与文案组合区 (宽屏模式下单独布局) */}
          <div className={`${current.isWide ? 'w-2/3 h-full flex flex-col justify-center items-start pl-12' : 'w-full flex flex-col items-center'}`}>
            <div className={`${current.isWide ? 'mb-6 text-left' : 'text-center mb-4'} z-20`}>
              <div className={`text-[10px] ${textColors[current.themeColor]} font-bold tracking-[0.4em] uppercase mb-2 opacity-80`}>{current.title}</div>
              <h2 className={`${current.isWide ? 'text-7xl' : 'text-8xl'} font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/20 drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]`}>
                {current.mainText}
              </h2>
            </div>

            <div className={`${current.isWide ? 'w-full max-w-md' : 'w-full mb-8'} bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm relative`}>
              <div className="absolute -top-2 left-4 px-2 bg-[#020617] text-[8px] text-white/40 font-bold uppercase tracking-widest">Analysis Result</div>
              <p className={`text-white ${current.isWide ? 'text-left' : 'text-center'} text-base font-black tracking-wider leading-tight`}>
                {current.desc.split('\n')[0]}<br/>
                <span className={textColors[current.themeColor]}>{current.desc.split('\n')[1]}</span>
              </p>
            </div>
          </div>

          {/* 5. 底部信息 (宽屏模式下绝对定位) */}
          <div className={`${current.isWide ? 'absolute bottom-8 left-12 right-12' : 'w-full'} flex flex-col items-center space-y-5 z-20`}>
            <div className={`${current.isWide ? 'w-full flex justify-between items-center' : 'flex flex-col items-center space-y-2'}`}>
              <div className="flex items-center space-x-2 text-white/40">
                <Fingerprint size={16} />
                <span className="text-[10px] font-black tracking-[0.3em] uppercase">Serial No. {current.serial} | 财富真相手册</span>
              </div>
              
              {/* 内部导航点 */}
              <div className="flex space-x-2">
                {CHAPTERS.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIdx ? `w-8 bg-white shadow-[0_0_10px_white]` : 'w-2 bg-white/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 边角装饰 */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-white/5 rounded-tl-xl pointer-events-none"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-white/5 rounded-br-xl pointer-events-none"></div>
        </div>

        {/* 外部右箭头 */}
        <button 
          onClick={nextSlide}
          className="hidden md:flex absolute -right-16 lg:-right-24 z-30 p-4 text-white/20 hover:text-white transition-all hover:scale-125 group"
        >
          <ChevronRight size={48} strokeWidth={1} className="group-hover:drop-shadow-[0_0_8px_white]" />
        </button>

      </div>

      {/* 底部提示 */}
      <div className="mt-8 text-white/20 text-[10px] font-bold tracking-widest uppercase flex items-center space-x-2">
        <span className="animate-pulse">Click Arrows or Use Keyboard ← → to navigate</span>
      </div>

    </div>
  );
};

export default App;