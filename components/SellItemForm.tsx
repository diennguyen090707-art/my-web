import React, { useState, useRef } from 'react';
import { GameType, TradeMethod, Listing, ItemStatus } from '../types';
import { Upload, X, Image as ImageIcon, DollarSign, Tag, Info } from 'lucide-react';

interface SellItemFormProps {
  userId: string;
  username: string;
  onSubmit: (listing: Partial<Listing>) => Promise<void>;
  onCancel: () => void;
}

export const SellItemForm: React.FC<SellItemFormProps> = ({ userId, username, onSubmit, onCancel }) => {
  const [game, setGame] = useState<GameType>(GameType.CS2);
  const [itemName, setItemName] = useState('');
  const [price, setPrice] = useState<string>('');
  const [tradeMethod, setTradeMethod] = useState<TradeMethod>(TradeMethod.P2P);
  
  // Specific attributes
  const [floatValue, setFloatValue] = useState('');
  const [rank, setRank] = useState('');
  
  // Image handling
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !price || !imagePreview) {
      alert("Please fill in all required fields and upload an image.");
      return;
    }

    setIsSubmitting(true);

    try {
      const newListing: Partial<Listing> = {
        sellerId: userId,
        sellerName: username,
        game,
        itemName,
        price: Number(price.replace(/[^0-9]/g, '')), // Ensure number
        image: imagePreview, // In a real app, upload to S3/Cloudinary first
        status: ItemStatus.ON_SALE,
        tradeMethod,
        createdAt: new Date().toISOString(),
        // Add optional fields based on game
        ...(game === GameType.CS2 && floatValue ? { float: Number(floatValue) } : {}),
        ...(game === GameType.LOL && rank ? { rank } : {}),
      };

      await onSubmit(newListing);
    } catch (error) {
      console.error("Error submitting listing", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fadeIn">
      <div className="bg-nexus-card border border-gray-700 rounded-xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
          <h2 className="text-3xl font-bold text-white">List Item for Sale</h2>
          <button onClick={onCancel} className="text-gray-400 hover:text-white transition">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Game Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Select Game</label>
            <div className="grid grid-cols-3 gap-4">
              {[GameType.CS2, GameType.DOTA2, GameType.LOL].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGame(g)}
                  className={`py-3 px-4 rounded-lg font-bold transition flex items-center justify-center gap-2 border ${
                    game === g 
                      ? 'bg-nexus-accent border-blue-400 text-white shadow-lg shadow-blue-500/20' 
                      : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Item Image</label>
            <div 
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition relative group overflow-hidden ${
                imagePreview ? 'border-nexus-success bg-gray-900' : 'border-gray-600 hover:border-nexus-accent hover:bg-gray-800'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                className="hidden" 
                accept="image/*"
              />
              
              {imagePreview ? (
                <div className="relative h-64 w-full">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition backdrop-blur-sm">
                    <p className="text-white font-medium flex items-center gap-2">
                      <Upload size={20} /> Change Image
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8">
                  <ImageIcon size={48} className="text-gray-500 mb-4" />
                  <p className="text-lg text-gray-300 font-medium">Click to upload image</p>
                  <p className="text-sm text-gray-500">JPG, PNG, WEBP up to 5MB</p>
                </div>
              )}
            </div>
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Item Name</label>
              <div className="relative">
                <Tag className="absolute left-3 top-3 text-gray-500" size={18} />
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-nexus-accent"
                  placeholder="e.g. Dragon Lore, Pudge Hook..."
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Price (VND)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 text-gray-500" size={18} />
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-nexus-accent"
                  placeholder="e.g. 500000"
                  required
                  min="10000"
                />
              </div>
            </div>
          </div>

          {/* Game Specific Fields */}
          <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
             <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
               <Info size={16} /> {game} Details
             </h3>
             
             {game === GameType.CS2 && (
               <div>
                 <label className="block text-xs text-gray-400 mb-1">Float Value (Optional)</label>
                 <input
                    type="number"
                    step="0.00001"
                    value={floatValue}
                    onChange={(e) => setFloatValue(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm text-white"
                    placeholder="0.00 - 1.00"
                 />
               </div>
             )}

             {game === GameType.LOL && (
               <div>
                 <label className="block text-xs text-gray-400 mb-1">Rank / Tier (Optional)</label>
                 <select
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm text-white"
                 >
                   <option value="">-- Select Rank --</option>
                   <option value="Unranked">Unranked</option>
                   <option value="Iron">Iron</option>
                   <option value="Bronze">Bronze</option>
                   <option value="Silver">Silver</option>
                   <option value="Gold">Gold</option>
                   <option value="Platinum">Platinum</option>
                   <option value="Emerald">Emerald</option>
                   <option value="Diamond">Diamond</option>
                   <option value="Master">Master</option>
                   <option value="Grandmaster">Grandmaster</option>
                   <option value="Challenger">Challenger</option>
                 </select>
               </div>
             )}

             {game === GameType.DOTA2 && (
               <p className="text-xs text-gray-500 italic">No specific attributes required for Dota 2 items.</p>
             )}
          </div>

          {/* Trade Method */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Trade Method</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="tradeMethod" 
                  checked={tradeMethod === TradeMethod.P2P} 
                  onChange={() => setTradeMethod(TradeMethod.P2P)}
                  className="w-4 h-4 text-nexus-accent"
                />
                <span className="text-white">P2P (Direct Transfer)</span>
              </label>
              {game !== GameType.LOL && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="tradeMethod" 
                    checked={tradeMethod === TradeMethod.BOT} 
                    onChange={() => setTradeMethod(TradeMethod.BOT)}
                    className="w-4 h-4 text-nexus-accent"
                  />
                  <span className="text-white">Bot Deposit (Automated)</span>
                </label>
              )}
            </div>
            {game === GameType.LOL && tradeMethod === TradeMethod.BOT && (
               <p className="text-xs text-red-400 mt-1">Note: League of Legends only supports P2P trading.</p>
            )}
          </div>

          <div className="pt-4 border-t border-gray-700 flex gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] bg-nexus-accent hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              {isSubmitting ? 'Processing...' : 'Post Listing Now'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};