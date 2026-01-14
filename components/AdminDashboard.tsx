import React, { useState, useEffect } from 'react';
import { User, DailyStats, Listing } from '../types';
import { MockBackend } from '../services/mockBackend';
import { ShieldCheck, XCircle, CheckCircle, BarChart3, Users, DollarSign, Activity, Package, Lock, Unlock } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'kyc' | 'listings' | 'escrow'>('kyc');
  const [pendingUsers, setPendingUsers] = useState<User[]>([]);
  const [pendingListings, setPendingListings] = useState<Listing[]>([]);
  const [escrowItems, setEscrowItems] = useState<Listing[]>([]);
  const [stats, setStats] = useState<DailyStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [users, listings, escrow, daily] = await Promise.all([
      MockBackend.getPendingVerifications(),
      MockBackend.getPendingListings(),
      MockBackend.getEscrowTransactions(),
      MockBackend.getDailyStats()
    ]);
    setPendingUsers(users);
    setPendingListings(listings);
    setEscrowItems(escrow);
    setStats(daily);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVerifyUser = async (userId: string, approve: boolean) => {
    await MockBackend.verifyUser(userId, approve);
    fetchData();
  };

  const handleApproveListing = async (listingId: string, approve: boolean) => {
    await MockBackend.approveListing(listingId, approve);
    fetchData();
  };

  const handleReleaseEscrow = async (listingId: string) => {
    if(window.confirm("Confirm that the buyer has received the item? This will release funds to the seller.")) {
       await MockBackend.confirmSafeTransaction(listingId);
       fetchData();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-700 pb-4">
        <h1 className="text-3xl font-bold text-white flex items-center gap-2">
           <ShieldCheck className="text-nexus-gold" /> Admin Dashboard
        </h1>
        <div className="flex gap-2 mt-4 md:mt-0">
          <button 
            onClick={() => setActiveTab('kyc')}
            className={`px-4 py-2 rounded-lg font-bold transition flex items-center gap-2 ${activeTab === 'kyc' ? 'bg-nexus-accent text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            <Users size={18} /> Seller KYC ({pendingUsers.length})
          </button>
          <button 
            onClick={() => setActiveTab('listings')}
            className={`px-4 py-2 rounded-lg font-bold transition flex items-center gap-2 ${activeTab === 'listings' ? 'bg-nexus-accent text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            <Package size={18} /> Approvals ({pendingListings.length})
          </button>
          <button 
            onClick={() => setActiveTab('escrow')}
            className={`px-4 py-2 rounded-lg font-bold transition flex items-center gap-2 ${activeTab === 'escrow' ? 'bg-nexus-accent text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
          >
            <Lock size={18} /> Escrow ({escrowItems.length})
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
           <div className="bg-nexus-card p-6 rounded-xl border border-gray-700 shadow-lg">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-gray-400 font-bold">Total Volume</h3>
                <DollarSign className="text-nexus-success" />
             </div>
             <p className="text-2xl font-bold text-white">{stats.totalVolume.toLocaleString()} đ</p>
           </div>
           
           <div className="bg-nexus-card p-6 rounded-xl border border-gray-700 shadow-lg relative overflow-hidden">
             <div className="absolute right-0 top-0 p-4 opacity-10">
               <Lock size={64} className="text-yellow-500" />
             </div>
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-yellow-400 font-bold">Held in Escrow</h3>
                <Lock className="text-yellow-500" />
             </div>
             <p className="text-2xl font-bold text-white">{stats.escrowVolume.toLocaleString()} đ</p>
             <p className="text-xs text-gray-500 mt-1">Pending safe completion</p>
           </div>

           <div className="bg-nexus-card p-6 rounded-xl border border-gray-700 shadow-lg">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-gray-400 font-bold">Successful Orders</h3>
                <Activity className="text-blue-400" />
             </div>
             <p className="text-2xl font-bold text-white">{stats.successfulOrders}</p>
           </div>

           <div className="bg-nexus-card p-6 rounded-xl border border-gray-700 shadow-lg">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-gray-400 font-bold">Pending Actions</h3>
                <ShieldCheck className="text-red-400" />
             </div>
             <p className="text-2xl font-bold text-white">{pendingUsers.length + pendingListings.length + escrowItems.length}</p>
           </div>
        </div>
      )}

      {/* Content Area */}
      <div className="bg-gray-900/50 rounded-xl border border-gray-800 p-6 min-h-[400px]">
        {loading ? (
          <div className="flex items-center justify-center h-full text-gray-500">Loading admin data...</div>
        ) : (
          <>
            {/* KYC TAB */}
            {activeTab === 'kyc' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white mb-4">Pending Seller Applications</h2>
                {pendingUsers.length === 0 ? (
                  <p className="text-gray-500 italic">No pending verifications.</p>
                ) : (
                  pendingUsers.map(u => (
                    <div key={u.id} className="bg-nexus-card border border-gray-700 rounded-xl p-6 flex flex-col md:flex-row gap-6 shadow-xl">
                      <div className="flex-1 grid grid-cols-3 gap-2">
                         {u.kycImages && (
                           <>
                             <img src={u.kycImages.frontId} className="w-full h-24 object-cover rounded bg-black" title="Front ID" />
                             <img src={u.kycImages.backId} className="w-full h-24 object-cover rounded bg-black" title="Back ID" />
                             <img src={u.kycImages.face} className="w-full h-24 object-cover rounded bg-black" title="Selfie" />
                           </>
                         )}
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                         <div>
                           <h3 className="text-lg font-bold text-white">{u.username} <span className="text-gray-500 text-sm">({u.email})</span></h3>
                           <div className="mt-2 text-sm text-gray-300 bg-gray-800 p-3 rounded">
                              <p><strong>Bank:</strong> {u.bankInfo?.bankName}</p>
                              <p><strong>Acc:</strong> {u.bankInfo?.accountNumber}</p>
                              <p><strong>Holder:</strong> {u.bankInfo?.accountHolder}</p>
                           </div>
                         </div>
                         <div className="flex gap-3 mt-4">
                           <button onClick={() => handleVerifyUser(u.id, true)} className="flex-1 bg-nexus-success hover:bg-green-600 text-white py-2 rounded font-bold flex items-center justify-center gap-2"><CheckCircle size={16} /> Approve</button>
                           <button onClick={() => handleVerifyUser(u.id, false)} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded font-bold flex items-center justify-center gap-2"><XCircle size={16} /> Reject</button>
                         </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* LISTINGS TAB */}
            {activeTab === 'listings' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white mb-4">Pending Listings Approval</h2>
                {pendingListings.length === 0 ? (
                  <p className="text-gray-500 italic">No items waiting for approval.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pendingListings.map(item => (
                      <div key={item.id} className="bg-nexus-card border border-gray-700 rounded-xl p-4 flex gap-4">
                        <img src={item.image} className="w-24 h-24 object-cover rounded-lg bg-gray-800" />
                        <div className="flex-1">
                          <h3 className="font-bold text-white">{item.itemName}</h3>
                          <p className="text-sm text-gray-400">{item.game} | {item.tradeMethod}</p>
                          <p className="text-nexus-gold font-bold mt-1">{item.price.toLocaleString()} đ</p>
                          <p className="text-xs text-gray-500 mt-1">Seller: {item.sellerName}</p>
                          
                          <div className="flex gap-2 mt-3">
                             <button onClick={() => handleApproveListing(item.id, true)} className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded text-sm">Approve</button>
                             <button onClick={() => handleApproveListing(item.id, false)} className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded text-sm">Reject</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ESCROW TAB */}
            {activeTab === 'escrow' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white mb-4">Safe Transaction (Escrow) Management</h2>
                <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-lg mb-4 text-blue-200 text-sm">
                  <Unlock className="inline mr-2" size={16} /> 
                  Confirming these transactions will release the held funds to the Seller. Only do this after confirming item delivery.
                </div>
                
                {escrowItems.length === 0 ? (
                  <p className="text-gray-500 italic">No active escrow transactions.</p>
                ) : (
                  <div className="space-y-4">
                    {escrowItems.map(item => (
                      <div key={item.id} className="bg-nexus-card border border-yellow-500/30 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-yellow-900/30 rounded-full text-yellow-500">
                            <Lock size={24} />
                          </div>
                          <div>
                            <h3 className="font-bold text-white">{item.itemName}</h3>
                            <p className="text-sm text-gray-400">Seller: <span className="text-white">{item.sellerName}</span></p>
                            <p className="text-sm text-gray-400">Funds Held: <span className="text-nexus-success font-bold">{item.price.toLocaleString()} đ</span></p>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleReleaseEscrow(item.id)}
                          className="bg-nexus-success hover:bg-green-600 text-white px-6 py-2 rounded-lg font-bold shadow-lg shadow-green-900/20 flex items-center gap-2"
                        >
                          <Unlock size={18} /> Release Funds
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};