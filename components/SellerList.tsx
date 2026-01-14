import React from 'react';
import { SellerRank } from '../types';
import { Star, ShieldCheck, ShoppingBag, Calendar } from 'lucide-react';

interface SellerListProps {
  sellers: SellerRank[];
}

export const SellerList: React.FC<SellerListProps> = ({ sellers }) => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <ShieldCheck className="text-nexus-success" /> Trusted Verified Shops
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sellers.map((seller) => (
          <div key={seller.id} className="bg-nexus-card border border-gray-700 rounded-xl p-5 hover:border-nexus-accent transition-all duration-300 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img 
                    src={seller.avatar} 
                    alt={seller.username} 
                    className="w-14 h-14 rounded-full border-2 border-gray-600 group-hover:border-nexus-gold transition bg-gray-800"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-nexus-dark rounded-full p-0.5">
                    <ShieldCheck size={16} className="text-nexus-success fill-current" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-1">
                    {seller.username}
                  </h3>
                  <div className="flex items-center text-yellow-400 text-xs gap-1">
                     <Star size={12} fill="currentColor" />
                     <span className="font-bold">{seller.reputation}</span>
                     <span className="text-gray-500">Reputation</span>
                  </div>
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-700 group-hover:text-nexus-gold/20 transition select-none">
                #{seller.rank}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                <p className="text-gray-400 text-xs uppercase mb-1">Total Sales</p>
                <p className="text-nexus-success font-bold text-sm">
                  {seller.totalSales.toLocaleString('vi-VN', { notation: 'compact' })} đ
                </p>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                <p className="text-gray-400 text-xs uppercase mb-1">Orders</p>
                <p className="text-blue-400 font-bold text-sm flex items-center justify-center gap-1">
                  <ShoppingBag size={12} /> {seller.completedOrders}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-700 flex justify-between items-center text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar size={12} /> Joined {seller.joinedDate}
              </div>
              <button className="text-nexus-accent hover:text-white transition font-medium">
                Visit Shop &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};