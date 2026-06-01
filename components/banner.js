'use client';

export default function Banner({ side = 'left' }) {
  return (
    <div className={`hidden xl:block fixed top-1/2 -translate-y-1/2 ${side === 'left' ? 'left-4' : 'right-4'} w-48 h-[800px] z-0 opacity-80 hover:opacity-100 transition-opacity duration-300`}>
      <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-amber-400/30 shadow-2xl">
        <img 
          src="/banner.png" 
          alt="Banner Copa do Mundo" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent" />
      </div>
    </div>
  );
}