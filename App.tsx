import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ItemCard } from './components/ItemCard';
import { TopSellersChart } from './components/TopSellersChart';
import { SellerList } from './components/SellerList';
import { TopSellersTable } from './components/TopSellersTable';
import { AuthModal } from './components/AuthModal';
import { SellItemForm } from './components/SellItemForm';
import { TransactionHistory } from './components/TransactionHistory';
import { NewsSection } from './components/NewsSection';
import { PurchaseSuccessModal } from './components/PurchaseSuccessModal';
import { SellerVerification } from './components/SellerVerification'; // New Component
import { AdminDashboard } from './components/AdminDashboard'; // New Component
import { User, Listing, GameType, Transaction } from './types';
import { MockBackend } from './services/mockBackend';
import { MOCK_RANKING } from './constants';
import { X, CheckCircle, AlertTriangle, CreditCard, ShieldCheck, TrendingUp, History, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState('home'); // home, market, ranking, profile, sell, admin
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Listing[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filterGame, setFilterGame] = useState<GameType | 'ALL'>('ALL');
  
  // Modal States
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  
  // Transaction Result Modal State
  const [transactionResult, setTransactionResult] = useState<{
    item: Listing;
    status: 'success' | 'error';
    message: string;
  } | null>(null);
  
  const [depositAmount, setDepositAmount] = useState(100000);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notification, setNotification] = useState<{msg: string, type: 'success' | 'error' | 'info'} | null>(null);

  const fetchTransactions = async (userId: string) => {
    try {
      const history = await MockBackend.getHistory(userId);
      setTransactions(history);
    } catch (error) {
      console.error("Failed to fetch history", error);
    }
  };

  useEffect(() => {
    // Initial Load - Mock fetching data
    const loadData = async () => {
      const listings = await MockBackend.getListings();
      setItems(listings);
    };
    loadData();
  }, []);

  const showNotify = (msg: string, type: 'success' | 'error' | 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // --- Auth Handlers ---
  const handleLogin = async (username: string, password?: string) => {
    try {
      const user = await MockBackend.login(username, password);
      setUser(user);
      
      if (user.role === 'admin') {
        setView('admin');
        // Show daily stats toast on admin login
        const stats = await MockBackend.getDailyStats();
        showNotify(`Daily Report: ${stats.successfulOrders} transactions today!`, 'info');
      } else {
        fetchTransactions(user.id);
        showNotify(`Welcome back, ${user.username}!`, 'success');
      }
    } catch (e: any) {
      showNotify(e.message, 'error');
    }
  };

  const handleRegister = async (username: string, email: string) => {
    try {
      const user = await MockBackend.register(username, email);
      setUser(user);
      fetchTransactions(user.id);
      showNotify(`Account created! Please verify ID to start selling.`, 'success');
    } catch (e: any) {
      showNotify(e.message, 'error');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setTransactions([]);
    setView('home');
    showNotify('Logged out successfully', 'success');
  };

  // --- Verification Handler ---
  const handleSubmitKYC = async (bankInfo: any, images: any) => {
    if(!user) return;
    try {
      const updatedUser = await MockBackend.submitKYC(user.id, bankInfo, images);
      setUser(updatedUser);
      showNotify("Verification submitted! Admin will review shortly.", "success");
    } catch (e: any) {
      showNotify("Submission failed.", "error");
    }
  };

  // --- Transaction Handlers ---

  const handleBuy = async (item: Listing) => {
    if (!user) {
      setShowAuthModal(true);
      showNotify("Please login to purchase", "error");
      return;
    }
    
    // Immediate check for balance to give visual feedback
    if (user.balance < item.price) {
      setTransactionResult({
        item: item,
        status: 'error',
        message: `Insufficient balance. You need ${(item.price - user.balance).toLocaleString('vi-VN')} đ more.`
      });
      return;
    }

    setIsProcessing(true);
    try {
      const result = await MockBackend.buyItem(user.id, item.id);
      
      if (result.success) {
        // Update local state
        setUser({ ...user, balance: result.newBalance });
        await fetchTransactions(user.id); 
        
        // Refresh items list to remove the sold item
        const updatedItems = await MockBackend.getListings();
        setItems(updatedItems);

        // Show Success Modal
        setTransactionResult({
          item: item,
          status: 'success',
          message: 'Item has been added to your inventory.'
        });
        
      } else {
        setTransactionResult({
          item: item,
          status: 'error',
          message: result.message
        });
      }
    } catch (e: any) {
      setTransactionResult({
        item: item,
        status: 'error',
        message: e.message || "Transaction failed."
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeposit = async () => {
    if (!user) return;
    setIsProcessing(true);
    try {
      const newBalance = await MockBackend.deposit(user.id, depositAmount);
      setUser({ ...user, balance: newBalance });
      await fetchTransactions(user.id); // Refresh history
      showNotify(`Successfully deposited ${depositAmount.toLocaleString()} VND`, "success");
      setShowDepositModal(false);
    } catch (e) {
      showNotify("Deposit failed", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSellItem = async (newListing: Partial<Listing>) => {
    try {
      await MockBackend.createListing(newListing);
      const updatedItems = await MockBackend.getListings();
      setItems(updatedItems);
      showNotify("Item listed successfully!", "success");
      setView('market'); 
    } catch (error: any) {
      // Catch "Must be verified" error
      showNotify(error.message, "error");
      if(error.message.includes("Verified")) {
        setView('profile'); // Redirect to verification page
      }
    }
  };

  // --- Views ---

  const renderMarketplace = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-white">Marketplace</h1>
        <div className="flex gap-2">
          {['ALL', GameType.CS2, GameType.DOTA2, GameType.LOL].map(g => (
            <button
              key={g}
              onClick={() => setFilterGame(g as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${filterGame === g ? 'bg-nexus-accent text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.filter(i => filterGame === 'ALL' || i.game === filterGame).map(item => (
          <ItemCard key={item.id} item={item} onBuy={handleBuy} disabled={isProcessing} />
        ))}
        {items.length === 0 && <p className="text-gray-500 col-span-full text-center py-10">No items found.</p>}
      </div>
    </div>
  );

  const renderHome = () => (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/gaming/1920/600')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-nexus-dark to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-6">
            Trade Skins. Safe. Fast.
          </h1>
          <p className="mt-4 text-xl text-gray-300 max-w-3xl mx-auto">
            The most secure P2P and Bot-automated marketplace for CS2, Dota 2, and League of Legends. 
            Instant withdrawal, AI price analysis, and 24/7 support.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button onClick={() => setView('market')} className="px-8 py-3 bg-nexus-accent hover:bg-blue-600 rounded-lg text-white font-bold text-lg transition shadow-lg shadow-blue-500/30">
              Start Trading
            </button>
            <button 
              onClick={() => {
                if(user) setView('sell');
                else setShowAuthModal(true);
              }}
              className="px-8 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg text-white font-bold text-lg transition"
            >
              Sell Item
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="bg-nexus-card p-6 rounded-xl border border-gray-800">
          <ShieldCheck size={48} className="mx-auto text-nexus-success mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">100% Secure</h3>
          <p className="text-gray-400">Escrow system ensures you get your item or your money back.</p>
        </div>
        <div className="bg-nexus-card p-6 rounded-xl border border-gray-800">
          <CreditCard size={48} className="mx-auto text-nexus-accent mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Instant Cashout</h3>
          <p className="text-gray-400">Withdraw to local banks via QR code instantly.</p>
        </div>
        <div className="bg-nexus-card p-6 rounded-xl border border-gray-800">
          <div className="mx-auto w-12 h-12 flex items-center justify-center bg-purple-500/20 rounded-full mb-4 text-purple-400 font-bold text-2xl">AI</div>
          <h3 className="text-xl font-bold text-white mb-2">Gemini Analysis</h3>
          <p className="text-gray-400">Smart price checking powered by Google Gemini AI.</p>
        </div>
      </div>

      <NewsSection />
    </div>
  );

  return (
    <div className="min-h-screen bg-nexus-dark text-gray-100 font-sans pb-20">
      <Navbar 
        user={user} 
        onNavigate={setView} 
        onLoginClick={() => setShowAuthModal(true)} 
        onLogoutClick={handleLogout}
        onDepositClick={() => setShowDepositModal(true)}
      />

      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-20 right-5 z-50 px-6 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-bounce 
          ${notification.type === 'success' ? 'bg-nexus-success text-white' : 
            notification.type === 'error' ? 'bg-nexus-danger text-white' : 'bg-blue-600 text-white'}`}>
           {notification.type === 'success' ? <CheckCircle size={20} /> : notification.type === 'error' ? <AlertTriangle size={20} /> : <BarChart3 size={20} />}
           {notification.msg}
        </div>
      )}

      {/* Main Content Router */}
      <main>
        {view === 'admin' && user?.role === 'admin' && <AdminDashboard />}

        {view === 'home' && renderHome()}
        
        {view === 'market' && renderMarketplace()}
        
        {view === 'sell' && user && (
          <SellItemForm 
            userId={user.id} 
            username={user.username} 
            onSubmit={handleSellItem}
            onCancel={() => setView('market')}
          />
        )}
        
        {view === 'ranking' && (
          <div className="max-w-6xl mx-auto px-4 py-12 animate-fadeIn">
             <div className="mb-8 text-center">
               <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-nexus-gold to-orange-500 mb-2">
                 Elite Sellers
               </h1>
               <p className="text-gray-400">Verified merchants with the highest transaction volumes this month.</p>
             </div>
             <TopSellersTable sellers={MOCK_RANKING} />
             <div className="mt-12">
                <TopSellersChart data={MOCK_RANKING} />
             </div>
          </div>
        )}

        {view === 'profile' && user && (
           <div className="max-w-6xl mx-auto px-4 py-12">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* Left Column: Stats */}
               <div className="lg:col-span-1 space-y-6">
                 <div className="bg-nexus-card rounded-xl p-6 border border-gray-700 text-center">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white mb-4 shadow-lg shadow-blue-500/30">
                      {user.username[0]}
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-1">{user.username}</h2>
                    <p className="text-gray-400 text-sm mb-4">{user.email}</p>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Available Balance</p>
                      <p className="text-3xl font-bold text-nexus-success">{user.balance.toLocaleString()} đ</p>
                    </div>
                 </div>

                 <div className="bg-nexus-card rounded-xl p-6 border border-gray-700">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <TrendingUp size={18} className="text-nexus-gold" /> Account Status
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Member Since</span>
                        <span>Nov 2024</span>
                      </div>
                      <div className="flex justify-between">
                         <span className="text-gray-400">Role</span>
                         <span className="capitalize">{user.role}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Reputation</span>
                        <span className="text-yellow-400 font-bold">New Seller</span>
                      </div>
                    </div>
                 </div>
               </div>

               {/* Right Column: History & KYC */}
               <div className="lg:col-span-2 space-y-8">
                  {/* Seller Verification Component */}
                  <SellerVerification user={user} onSubmit={handleSubmitKYC} />

                  <div className="bg-nexus-card rounded-xl border border-gray-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        <History className="text-blue-400" /> Transaction History
                      </h3>
                      <button className="text-sm text-nexus-accent hover:text-white transition">Export CSV</button>
                    </div>
                    <div className="p-0">
                      <TransactionHistory transactions={transactions} />
                    </div>
                  </div>
               </div>
             </div>
           </div>
        )}
      </main>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      <PurchaseSuccessModal 
        item={transactionResult?.item || null}
        status={transactionResult?.status || null}
        message={transactionResult?.message || ''}
        onClose={() => setTransactionResult(null)} 
        onDeposit={() => setShowDepositModal(true)}
      />

      {showDepositModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-nexus-card w-full max-w-md rounded-xl border border-gray-700 shadow-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Deposit Funds</h3>
              <button onClick={() => setShowDepositModal(false)} className="text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Select Amount (VND)</label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {[50000, 100000, 200000, 500000, 1000000, 2000000].map(amt => (
                    <button 
                      key={amt}
                      onClick={() => setDepositAmount(amt)}
                      className={`py-2 rounded border text-sm ${depositAmount === amt ? 'bg-nexus-accent border-nexus-accent text-white' : 'border-gray-600 text-gray-300 hover:border-gray-400'}`}
                    >
                      {amt.toLocaleString()}
                    </button>
                  ))}
                </div>
                <input 
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(Number(e.target.value))}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-nexus-accent"
                />
              </div>

              <div className="bg-white p-4 rounded-lg flex flex-col items-center justify-center">
                 <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NAP${user?.id}_${depositAmount}`} alt="QR Code" className="mb-2" />
                 <p className="text-gray-800 text-sm font-mono">Content: NAP {user?.id}</p>
              </div>

              <button 
                onClick={handleDeposit}
                disabled={isProcessing}
                className="w-full bg-nexus-success hover:bg-green-600 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
              >
                {isProcessing ? 'Processing...' : 'I have transferred'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;