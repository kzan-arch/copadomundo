'use client';

export default function Header() {
  return (
    <section className="max-w-6xl mx-auto mb-6">
            <div className="relative w-300 h-5 md:h-48 rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-400/20">
        <img 
          src="/header_banner.png" 
          alt="Copa do Mundo Banner" 
          className="w-490 h-45 object-cover"
        />
        {/* Overlay para garantir contraste se necessário */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-amber-400 to-amber-300 p-8 md:p-10 shadow-2xl">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_25%,rgba(68,68,68,.2)_50%,transparent_50%,transparent_75%,rgba(68,68,68,.2)_75%,rgba(68,68,68,.2))] bg-[length:60px_60px]" />
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left: Title and subtitle */}
          <div className="md:col-span-2 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-black text-amber-900 mb-2 leading-tight">
              Copa Do Mundo
            </h1>
            <p className="text-xl md:text-2xl font-bold text-amber-800">
              2026
            </p>
          </div>
          {/* Right: Brazil flag and CBF logo area */}
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-24 h-16 md:w-32 md:h-20 rounded-lg overflow-hidden shadow-lg ">
                <img
                src="https://www.logoquake.com/wp-content/uploads/2024/06/cbf-confederacao-brasileira-de-futebol-logoquake_215f8d-768x768.png"
                alt="CBF Logo"
                className="w-full h-full object-cover"
                />
            </div>


            <div className="text-center">
              <p className="text-sm font-bold text-amber-900">CBF</p>
              <p className="text-xs text-amber-800">Confederação Brasileira</p>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900" />
      </div>
    </section>
  );
}