'use client';

export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto mt-16 pt-8 border-t border-amber-400/30 text-center pb-8">
      <p className="text-amber-300 text-sm font-semibold">
        Copa do Mundo 2026 • Seleção Brasileira
      </p>
      <p className="text-amber-400/60 text-xs mt-2">
        Desenvolvido para a maior competição de futebol do mundo
      </p>
      <p className="text-amber-300 text-sm mt-4 font-bold">
        © 2023 CBF. Todos os direitos reservados.
      </p>
      <p className="text-amber-300 text-sm mt-4 font-bold">
        © Por Kauan Vinicius - SENAC T.I. 2026 
      </p>
      <link rel="icon" href="/favicon.ico" />
    </footer>
  );
}