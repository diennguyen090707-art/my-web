import React from 'react';
import { SellerRank } from '../types';
import { Trophy, Star, ShoppingBag, TrendingUp, Medal } from 'lucide-react';

interface TopSellersTableProps {
  sellers: SellerRank[];
}

export const TopSellersTable: React.FC<TopSellersTableProps> = ({ sellers }) => {
  // Sort sellers by completed orders (highest first)
  const sortedSellers = [...sellers].sort((a, b) => b.completedOrders - a.completedOrders);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Trophy className="text-yellow-400 fill-yellow-400/20" size={24} />;
      case 1: return <Medal className="text-gray-300 fill-gray-300/20" size={24} />;
      case 2: return <Medal className="text-orange-400 fill-orange-400/20" size={24} />;
      default: return <span className="font-bold text-gray-500 text-lg">#{index + 1}</span>;
    }
  };

  return (
    <div className="bg-nexus-card border border-gray-700 rounded-xl overflow-hidden shadow-2xl animate-fadeIn">
      <div className="p-6 border-b border-gray-700 bg-gray-800/50 flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-white flex items-center gap-2">
             <Trophy className="text-nexus-gold" /> Order Volume Leaderboard
           </h2>
           <p className="text-gray-400 text-sm mt-1">Ranking based on total successful transactions.</p>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-gray-300">
          <thead className="bg-gray-900/80 text-gray-400 uppercase text-xs font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4 text-center w-20">Rank</th>
              <th className="px-6 py-4">Seller / Shop</th>
              <th className="px-6 py-4 text-center">Reputation</th>
              <th className="px-6 py-4 text-center bg-gray-800/50 text-nexus-accent border-b-2 border-nexus-accent">
                Completed Orders
              </th>
              <th className="px-6 py-4 text-right">Total Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {sortedSellers.map((seller, index) => (
              <tr 
                key={seller.id} 
                className={`hover:bg-gray-800/50 transition-colors duration-200 ${index < 3 ? 'bg-gradient-to-r from-gray-800/30 to-transparent' : ''}`}
              >
                {/* Rank Column */}
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center items-center h-full">
                    {getRankIcon(index)}
                  </div>
                </td>

                {/* Seller Info */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img 
                        src={seller.avatar} 
                        alt={seller.username} 
                        className={`w-12 h-12 rounded-full border-2 ${index === 0 ? 'border-yellow-400 shadow-lg shadow-yellow-500/20' : 'border-gray-600'}`} 
                      />
                      {index === 0 && (
                        <div className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[10px] font-bold px-1.5 rounded-full">
                          TOP 1
                        </div>
                      )}
                    </div>
                    <div>
                      <p className={`font-bold text-lg ${index === 0 ? 'text-yellow-400' : 'text-white'}`}>
                        {seller.username}
                      </p>
                      <p className="text-xs text-gray-500">Joined {seller.joinedDate}</p>
                    </div>
                  </div>
                </td>

                {/* Reputation */}
                <td className="px-6 py-4 text-center">
                  <div className="inline-flex items-center bg-gray-800 rounded-full px-3 py-1 border border-gray-600">
                    <Star size={14} className="text-yellow-400 fill-current mr-1" />
                    <span className="font-bold text-white">{seller.reputation}</span>
                  </div>
                </td>

                {/* Completed Orders (Highlighted) */}
                <td className="px-6 py-4 text-center bg-gray-800/30">
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-nexus-accent flex items-center gap-2">
                       {seller.completedOrders.toLocaleString()} <ShoppingBag size={16} />
                    </span>
                    {index === 0 && <span className="text-[10px] text-green-400 font-bold flex items-center"><TrendingUp size={10} className="mr-0.5" /> High Volume</span>}
                  </div>
                </td>

                {/* Total Revenue */}
                <td className="px-6 py-4 text-right">
                   <span className="font-mono text-nexus-success font-medium">
                     {seller.totalSales.toLocaleString('vi-VN', { notation: 'compact' })} đ
                   </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};