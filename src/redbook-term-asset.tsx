import React, { useState, useEffect } from 'react';
import { 
  Fingerprint, 
  Tag, 
  ShieldCheck,
  TrendingUp,
  Zap,
  Triangle,
  Wallet,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Coins,
  CircleDollarSign,
  Banknote,
  Lock
} from 'lucide-react';

const CHAPTERS = [
  {
    id: 'cover',
    title: 'WEALTH TRUTH MANUAL',
    mainText: '资产',
    desc: '安全、收益还是流动？\n这是财富版图的终极博弈。',
    serial: '05',
    themeColor: 'emerald',
    icon: <Wallet />,
    status: 'Portfolio: Scanned',
    showWealthIcons: true
  },
  {
    id: 'safety',
    title: 'THE CORE DEFENSE',
    mainText: '安全',
    desc: '本金的底线，就是\n你生命资产的“防火墙”',
    serial: '05',
    themeColor: 'blue',
    icon: <Lock />,
    status: 'Safety: 100%'
  },
  {
    id: 'return',
    title: 'GROWTH POTENTIAL',
    mainText: '收益',
    desc: '所有的涨幅，本质上都是\n对你承担风险的“溢价偿还”',
    serial: '05',
    themeColor: 'amber',
    icon: <TrendingUp />,
    status: 'Yield: Optimized'
  },
  {
    id: 'liquidity',
    title: 'CASH VELOCITY',
    mainText: '流动',
    desc: '不能立刻变现的钱，在\n危机面前只是一串“死数字”',
    serial: '05',
    themeColor: 'cyan',
    icon: <Zap />,
    status: 'Liquidity: High'
  },
  {
    id: 'triangle',
    title: 'IMPOSSIBLE TRIANGLE',
    mainText: '三角',
    desc: '安全、收益、流动性\n你永远无法同时拥有三者',
    serial: '05',
    themeColor: 'fuchsia',
    icon: <Triangle />,
    status: 'Trade-off: Active'
  },
  {
    id: 'wechat_cover',
    title: 'OFFICIAL ACCOUNT COVER',
    mainText: '资产真相',
    desc: '深度拆解：普通人如何打破\n投资中的“不可能三角”？',
    serial: '05',
    themeColor: 'emerald',
    icon: <Briefcase />,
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

      {/* 顶部页码 */}
      <div className="z-20 mb-6 flex flex-col items-center">
        <div className="px-4 py-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
          <span className="text-white/40 text-[10px] font-black tracking-widest uppercase">
            Page <span className="text-white text-sm">{String(currentIdx + 1).padStart(2, '0')}</span> / {String(CHAPTERS.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* 导航区域 */}
      <div className="relative flex items-center justify-center w-full max-w-6xl">
        
        <button onClick={prevSlide} className="hidden md:flex absolute -left-16 lg:-left-24 z-30 p-4 text-white/20 hover:text-white transition-all hover:scale-125 group">
          <ChevronLeft size={48} strokeWidth={1} className="group-hover:drop-shadow-[0_0_8px_white]" />
        </button>

        {/* 海报容器 */}
        <div 
          className={`
            relative z-10 bg-[#020617]/90 border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] flex overflow-hidden rounded-[2.5rem] transition-all duration-500
            ${current.isWide ? 'w-full max-w-[900px] aspect-[2.35/1] flex-row items-center p-12' : 'w-full max-w-[400px] aspect-[9/16] flex-col items-center justify-between p-8'}
          `}
        >
          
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

          <div className={`relative flex-grow flex items-center justify-center ${current.isWide ? 'w-1/3 h-full' : 'w-full'}`}>
            <div className={`absolute ${current.isWide ? 'w-48 h-48' : 'w-60 h-60'} border ${textColors[current.themeColor].replace('text', 'border')}/30 rotate-12 flex items-center justify-center`}>
              <div className={`absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 ${textColors[current.themeColor].replace('text', 'border')}`}></div>
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 ${textColors[current.themeColor].replace('text', 'border')} opacity-50`}></div>
              <div className="absolute -top-8 left-0 bg-white/5 border border-white/10 px-2 py-0.5">
                <span className={`text-[8px] ${textColors[current.themeColor]} font-bold uppercase tracking-tighter italic`}>{current.status}</span>
              </div>
            </div>

            {current.showWealthIcons && (
              <>
                <div className={`absolute ${current.isWide ? 'top-0 right-0' : 'top-10 right-10'} animate-bounce`}>
                  <Coins size={32} className="text-amber-400 opacity-60 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                </div>
                <div className={`absolute ${current.isWide ? 'bottom-0 left-0' : 'bottom-10 left-8'} animate-bounce delay-300`}>
                  <CircleDollarSign size={40} className="text-emerald-300 opacity-40 drop-shadow-[0_0_15px_rgba(16,185,129,0.4)]" />
                </div>
              </>
            )}

            <div className="relative z-20 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              {React.cloneElement(current.icon, { size: current.isWide ? 100 : 130, strokeWidth: 1 })}
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-20 bg-gradient-to-b ${colorConfig[current.themeColor]} to-transparent animate-pulse`}></div>
            </div>
          </div>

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

          <div className={`${current.isWide ? 'absolute bottom-8 left-12 right-12' : 'w-full'} flex flex-col items-center space-y-5 z-20`}>
            <div className={`${current.isWide ? 'w-full flex justify-between items-center' : 'flex flex-col items-center space-y-2'}`}>
              <div className="flex items-center space-x-2 text-white/40">
                <Fingerprint size={16} />
                <span className="text-[10px] font-black tracking-[0.3em] uppercase">Serial No. {current.serial} | 财富真相手册</span>
              </div>
              <div className="flex space-x-2">
                {CHAPTERS.map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIdx ? `w-8 bg-white shadow-[0_0_10px_white]` : 'w-2 bg-white/20'}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-white/5 rounded-tl-xl pointer-events-none"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-white/5 rounded-br-xl pointer-events-none"></div>
        </div>

        <button onClick={nextSlide} className="hidden md:flex absolute -right-16 lg:-right-24 z-30 p-4 text-white/20 hover:text-white transition-all hover:scale-125 group">
          <ChevronRight size={48} strokeWidth={1} className="group-hover:drop-shadow-[0_0_8px_white]" />
        </button>

      </div>

      <div className="mt-8 text-white/20 text-[10px] font-bold tracking-widest uppercase flex items-center space-x-2">
        <span className="animate-pulse">Use Arrows ← → to build your asset matrix</span>
      </div>

    </div>
  );
};

export default App;