import React from 'react';
import { SellerRank } from '../types';

interface TopSellersChartProps {
  data: SellerRank[];
}

export const TopSellersChart: React.FC<TopSellersChartProps> = ({ data }) => {
  // Find the maximum sales value to calculate bar percentages
  const maxSales = Math.max(...data.map(d => d.totalSales));

  return (
    <div className="w-full bg-nexus-card p-6 rounded-xl border border-gray-700 shadow-xl mb-8">
      <h2 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
        <span className="text-nexus-gold text-2xl">🏆</span> Monthly Sales Ranking
      </h2>
      
      <div className="space-y-4">
        {data.map((seller, index) => {
          const percentage = (seller.totalSales / maxSales) * 100;
          const isTop3 = index < 3;
          
          return (
            <div key={seller.id} className="relative">
              <div className="flex justify-between text-sm mb-1">
                <span className={`font-bold ${isTop3 ? 'text-white' : 'text-gray-400'}`}>
                  #{seller.rank} {seller.username}
                </span>
                <span className="text-gray-300 font-mono">
                  {seller.totalSales.toLocaleString('vi-VN', { notation: 'compact' })} đ
                </span>
              </div>
              
              <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                    index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-500' :
                    index === 2 ? 'bg-gradient-to-r from-orange-400 to-orange-600' :
                    'bg-nexus-accent'
                  }`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-700 flex justify-between text-xs text-gray-500">
        <span>Updates real-time based on transaction volume</span>
        <span>Includes P2P & Bot trades</span>
      </div>
    </div>
  );
};