import React from 'react';
import { Listing } from '../types';
import { CheckCircle, X, ShoppingBag, AlertCircle, CreditCard } from 'lucide-react';

interface PurchaseSuccessModalProps {
  item: Listing | null;
  status: 'success' | 'error' | null;
  message: string;
  onClose: () => void;
  onDeposit: () => void;
}

export const PurchaseSuccessModal: React.FC<PurchaseSuccessModalProps> = ({ item, status, message, onClose, onDeposit }) => {
  if (!item || !status) return null;

  const isSuccess = status === 'success';

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className={`bg-nexus-card w-full max-w-md rounded-2xl border-2 ${isSuccess ? 'border-nexus-success shadow-[0_0_50px_rgba(16,185,129,0.3)]' : 'border-nexus-danger shadow-[0_0_50px_rgba(239,68,68,0.3)]'} relative overflow-hidden transform transition-all scale-100`}>
        
        {/* Background Glow Effect */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 ${isSuccess ? 'bg-nexus-success/20' : 'bg-nexus-danger/20'} blur-3xl rounded-full`}></div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition z-10"
        >
          <X size={24} />
        </button>

        <div className="p-8 flex flex-col items-center text-center relative z-0">
          
          <div className={`mb-6 p-4 rounded-full border ${isSuccess ? 'bg-green-900/30 border-nexus-success/50' : 'bg-red-900/30 border-nexus-danger/50'}`}>
            {isSuccess ? (
              <CheckCircle size={48} className="text-nexus-success" />
            ) : (
              <AlertCircle size={48} className="text-nexus-danger" />
            )}
          </div>

          <h2 className="text-2xl font-bold text-white mb-2">{isSuccess ? 'Purchase Successful!' : 'Transaction Failed'}</h2>
          <p className="text-gray-400 text-sm mb-6">{message}</p>

          {/* Item Showcase */}
          <div className={`w-full bg-gray-900/80 rounded-xl p-4 border mb-6 group ${isSuccess ? 'border-gray-700' : 'border-red-900/50 grayscale'}`}>
            <div className="relative aspect-video w-full rounded-lg overflow-hidden mb-3 bg-gray-800">
              <img 
                src={item.image} 
                alt={item.itemName} 
                className="w-full h-full object-contain"
              />
              <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 rounded text-xs font-bold text-white backdrop-blur-sm border border-gray-600">
                {item.game}
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-white mb-1">{item.itemName}</h3>
            <div className={`flex justify-center items-center gap-2 font-mono font-bold text-lg ${isSuccess ? 'text-nexus-gold' : 'text-gray-500 line-through'}`}>
              -{item.price.toLocaleString('vi-VN')} đ
            </div>
          </div>

          <div className="flex gap-3 w-full">
            <button 
              onClick={onClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-lg transition"
            >
              Close
            </button>
            {isSuccess ? (
              <button 
                onClick={onClose}
                className="flex-1 bg-nexus-success hover:bg-green-600 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 shadow-lg shadow-green-900/20"
              >
                <ShoppingBag size={18} /> Inventory
              </button>
            ) : (
              <button 
                onClick={() => { onClose(); onDeposit(); }}
                className="flex-1 bg-nexus-accent hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
              >
                <CreditCard size={18} /> Deposit Now
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};