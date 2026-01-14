import React, { useState } from 'react';
import { Listing, TradeMethod, GameType } from '../types';
import { Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import { analyzeItemPrice } from '../services/geminiService';

interface ItemCardProps {
  item: Listing;
  onBuy: (item: Listing) => void;
  disabled?: boolean;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onBuy, disabled }) => {
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleAskAI = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLoadingAi(true);
    const advice = await analyzeItemPrice(item);
    setAiAdvice(advice);
    setLoadingAi(false);
  };

  const getGameColor = (game: GameType) => {
    switch(game) {
      case GameType.CS2: return 'border-orange-500/50 text-orange-400';
      case GameType.DOTA2: return 'border-red-500/50 text-red-400';
      case GameType.LOL: return 'border-blue-500/50 text-blue-400';
      default: return 'border-gray-500';
    }
  };

  return (
    <div className="bg-nexus-card rounded-xl overflow-hidden border border-gray-700 shadow-xl hover:shadow-2xl hover:border-nexus-accent transition-all duration-300 group relative flex flex-col">
      {/* Image Area */}
      <div className="relative h-48 w-full bg-gray-900 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.itemName} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 rounded-md text-xs font-bold bg-black/60 border ${getGameColor(item.game)} backdrop-blur-sm`}>
            {item.game}
          </span>
        </div>
        <div className="absolute top-2 right-2">
           {item.tradeMethod === TradeMethod.BOT ? (
             <span className="flex items-center gap-1 bg-green-900/80 text-green-300 px-2 py-1 rounded text-xs border border-green-700">
               <Bot size={12} /> Auto
             </span>
           ) : (
            <span className="flex items-center gap-1 bg-yellow-900/80 text-yellow-300 px-2 py-1 rounded text-xs border border-yellow-700">
              <User size={12} /> P2P
            </span>
           )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white truncate mb-1" title={item.itemName}>
            {item.itemName}
          </h3>
          <div className="flex justify-between items-center text-sm text-gray-400 mb-3">
             <span>Seller: {item.sellerName}</span>
             {item.float && <span className="font-mono text-xs">Float: {item.float}</span>}
             {item.rank && <span className="font-mono text-xs">{item.rank}</span>}
          </div>
        </div>

        {/* AI Advice Section */}
        {aiAdvice && (
          <div className="mb-3 p-2 bg-indigo-900/30 border border-indigo-500/30 rounded text-xs text-indigo-200 animate-fadeIn">
            <div className="flex items-center gap-1 mb-1 font-bold text-indigo-400">
              <Sparkles size={12} /> Gemini Analysis:
            </div>
            {aiAdvice}
          </div>
        )}

        <div className="mt-2 flex items-center justify-between">
          <span className="text-xl font-bold text-nexus-gold">
            {item.price.toLocaleString('vi-VN')} đ
          </span>
          <div className="flex gap-2">
            <button 
              onClick={handleAskAI}
              className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-300 transition"
              title="Ask AI"
            >
              {loadingAi ? <span className="animate-spin block w-4 h-4 border-2 border-white/20 border-t-white rounded-full"></span> : <Sparkles size={18} />}
            </button>
            <button 
              onClick={() => onBuy(item)}
              disabled={disabled}
              className={`px-4 py-2 rounded-lg font-medium transition ${disabled ? 'bg-gray-700 cursor-not-allowed text-gray-500' : 'bg-nexus-accent hover:bg-blue-600 text-white shadow-lg shadow-blue-600/20'}`}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};