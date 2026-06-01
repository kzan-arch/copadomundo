
'use client';

import Header from '../components/header';
import Descricao from '../components/Descricao';
import Jogadores from '../components/Jogadores';
import Footer from '../components/footer';
import Banner from '../components/banner';

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 py-8 px-4 md:py-12 md:px-6 relative overflow-x-hidden">
      {/* Banners Laterais (conforme rascunho do quadro branco) */}
      <Banner side="right" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <Header />
        <Descricao />
        <Jogadores />
        <Footer />
      </div>
    </main>
  );
}