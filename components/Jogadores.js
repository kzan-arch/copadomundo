'use client';

import { imageConfigDefault } from 'next/dist/shared/lib/image-config';
import { useEffect, useState } from 'react';

const players = [
  {
    name: 'Gabriel Magalhães',
    age: 28,
    team: 'Arsenal FC',
    position: 'Zagueiro',
    image: 'https://i.metroimg.com/vYs1B5OdyjZ3rIeJfR4gi2JesPjVqtRE7UELeQuYXl0/w:900/q:85/f:webp/plain/https://images.metroimg.com/2025/09/07215131/Gabriel-Magalhaes-Selecao-Brasileira.jpg',
  },
  {
    name: 'Neymar',
    age: 34,
    team: 'Santos FC',
    position: 'Atacante',
    image: 'https://tse4.mm.bing.net/th/id/OIF.YoI0KOTs2ASX6tzXyqt95g?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Endrick',
    age: 19,
    team: 'Real Madrid FC',
    position: 'Atacante',
    image: 'https://tse2.mm.bing.net/th/id/OIF.GzEE57vPUaWln42VgST9uA?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Gabriel Martinelli',
    age: 24,
    team: 'Arsenal FC',
    position: 'Atacante',
    image: 'https://static0.givemesportimages.com/wordpress/wp-content/uploads/2022/11/GettyImages-1401334679-scaled.jpg',
  },
  {
    name: 'Léo Pereira',
    age: 30,
    team: 'Flamengo FC',
    position: 'Zagueiro',
    image: 'https://tse1.mm.bing.net/th/id/OIP.Rq1QpR7IDnV11C_PVJJY8QHaEk?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Lucas Paquetá',
    age: 28,
    team: 'Flamengo FC',
    position: 'Meia',
    image: 'https://th.bing.com/th/id/R.8fad23cede0512fdf3f83b39c544e9a5?rik=Zs%2fYIbZjVMsf2g&pid=ImgRaw&r=0',
  },
  {
    name: 'Alisson Becker',
    age: 33,
    team: 'Liverpool FC',
    position: 'Goleiro',
    image: 'https://i.pinimg.com/736x/01/43/37/014337889e062a7d7a573010f11d53d9.jpg',
  },
  {
    name: 'Fabinho',
    age: 32,
    team: 'Al-Ittihad FC',
    position: 'Meia',
    image: 'https://s2-oglobo.glbimg.com/0f8VarmX965MGnRbj8oq9QRTynA=/4000x0/filters:format(jpeg)/https://i.s3.glbimg.com/v1/AUTH_da025474c0c44edd99332dddb09cabe8/internal_photos/bs/2023/B/0/WRSYjWQZqtS15bbrN8tg/f-ckwedxgaazkun.jpg',
  },
  {
    name: 'Carlos Casemiro',
    age: 34,
    team: 'Manchester United',
    position: 'Meia',
    image: 'https://img.olympics.com/images/image/private/t_s_16_9_g_auto/t_s_w1460/f_auto/primary/zftfxlkb2cqkjeyqcn6m',
  },
  {
    name: 'Raphinha',
    age: 29,
    team: 'Barcelona FC',
    position: 'Atacante',
    image: 'https://p2.trrsf.com/image/fget/cf/774/0/images.terra.com/2026/06/01/1420271468-raphinha-2048x1366.png',
  },
];

export default function Jogadores() {
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    players.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, index]);
      }, index * 60);
    });
  }, []);

  return (
    <section className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {players.map((player, index) => (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-2xl bg-linear-to-br from-amber-300 to-amber-200 p-6 shadow-lg transition-all duration-300 transform hover:shadow-2xl hover:scale-105 cursor-pointer ${
              visibleCards.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionDelay: `${index * 60}ms`,
            }}
          >
            {/* Card background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(139,90,0,.1)_25%,rgba(139,90,0,.1)_50%,transparent_50%,transparent_75%,rgba(139,90,0,.1)_75%,rgba(139,90,0,.1))] bg-size-[40px_40px]" />
            </div>

            <div className="relative z-10">
              {/* Player Image or Avatar */}
              <div className="mb-6 overflow-hidden rounded-xl bg-linear-to-br from-amber-100 to-amber-50 border-2 border-amber-400 shadow-md">
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Player Info */}
              <div className="space-y-3">
                <h2 className="text-xl font-black text-amber-900 line-clamp-2">
                  {player.name}.
                </h2>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-800">Idade:</span>
                    <span className="text-amber-700 font-semibold">{player.age} anos</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-800">Time:</span>
                    <span className="text-amber-700 font-semibold text-right text-xs">
                      {player.team}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-800">Posição:</span>
                    <span className="text-amber-700 font-semibold">{player.position}</span>
                  </div>
                </div>

                {/* Position badge */}
                <div className="pt-3 border-t-2 border-amber-400">
                  <span className="inline-block bg-amber-900 text-amber-100 px-3 py-1 rounded-full text-xs font-bold">
                    {player.position}
                  </span>
                </div>
              </div>
            </div>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-amber-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
}