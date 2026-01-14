import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const NEWS_ITEMS = [
  {
    id: 1,
    game: 'Dota 2',
    title: 'ESL One Raleigh 2025: Schedule, Format & Standings',
    author: 'Maya Sattar',
    date: 'Dec 06, 2024',
    image: 'https://picsum.photos/seed/eslone/400/250'
  },
  {
    id: 2,
    game: 'Dota 2',
    title: 'DOTA 2 ESL One Bangkok 2024: Schedule & Standings',
    author: 'Maya Sattar',
    date: 'Dec 13-15',
    image: 'https://picsum.photos/seed/bangkok/400/250'
  },
  {
    id: 3,
    game: 'League of Legends',
    title: 'LoL First Stand 2025: Schedule, Teams, Standings',
    author: 'Maya Sattar',
    date: 'Mar 06, 2025',
    image: 'https://picsum.photos/seed/firststand/400/250'
  },
  {
    id: 4,
    game: 'CS:GO',
    title: 'PGL Bucharest 2025: Schedule, Teams, & Standings',
    author: 'Maya Sattar',
    date: 'Apr 02, 2025',
    image: 'https://picsum.photos/seed/bucharest/400/250'
  }
];

export const NewsSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-8">
        <div>
           <h2 className="text-3xl font-bold text-white mb-2">Esports News</h2>
           <p className="text-gray-400">Latest updates from the competitive scene</p>
        </div>
        <button className="text-nexus-accent hover:text-white flex items-center gap-1 transition">
          View all <ArrowRight size={16} />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {NEWS_ITEMS.map(news => (
          <div key={news.id} className="bg-nexus-card rounded-xl overflow-hidden border border-gray-800 hover:border-nexus-accent transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-blue-500/10">
            <div className="h-48 overflow-hidden relative">
              <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
              <span className="absolute top-3 left-3 bg-nexus-accent/90 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">
                {news.game}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-100 mb-3 line-clamp-2 group-hover:text-nexus-accent transition leading-tight">
                {news.title}
              </h3>
              <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-700">
                <span className="flex items-center gap-1"><User size={12} /> {news.author}</span>
                <span className="flex items-center gap-1"><Calendar size={12} /> {news.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};