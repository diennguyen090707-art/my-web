
import React, { useState } from 'react';
import { User } from '../types';
import { Wallet, Menu, LogOut, ChevronDown, User as UserIcon, Shield, X, LayoutDashboard } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onNavigate: (view: string) => void;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onDepositClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onNavigate, onLoginClick, onLogoutClick, onDepositClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleNavigate = (view: string) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  };

  return (
    <nav className="bg-nexus-dark/95 border-b border-gray-800 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Desktop Nav */}
          <div className="flex items-center">
            <div className="flex-shrink-0 cursor-pointer flex items-center gap-2" onClick={() => handleNavigate('home')}>
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield size={20} className="text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                NEXUS
              </span>
            </div>
            
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <button onClick={() => handleNavigate('home')} className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">Trang chủ</button>
                <button onClick={() => handleNavigate('market')} className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">Chợ Skin</button>
                <button onClick={() => handleNavigate('ranking')} className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">Xếp hạng</button>
                {user?.role === 'admin' && (
                  <button onClick={() => handleNavigate('admin')} className="text-yellow-400 hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-bold transition flex items-center gap-1">
                    <LayoutDashboard size={14} /> Quản lý
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              {user ? (
                <>
                  <div className="flex items-center bg-gray-800/80 rounded-full px-4 py-1.5 border border-gray-700">
                    <Wallet size={16} className="text-nexus-success mr-2" />
                    <span className="text-sm font-mono text-nexus-success font-bold">
                      {user.balance.toLocaleString('vi-VN')} đ
                    </span>
                    <button 
                      onClick={onDepositClick}
                      className="ml-3 text-[10px] uppercase tracking-tighter bg-nexus-success hover:bg-green-600 text-white px-2 py-0.5 rounded font-bold transition"
                    >
                      Nạp
                    </button>
                  </div>

                  <div className="relative">
                    <button 
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center space-x-2 p-1 pl-2 rounded-full hover:bg-gray-800 transition text-gray-300 hover:text-white"
                    >
                      <span className="text-sm font-medium">{user.username}</span>
                      <div className="h-8 w-8 rounded-full bg-nexus-accent flex items-center justify-center text-white font-bold uppercase border border-gray-600">
                        {user.username[0]}
                      </div>
                      <ChevronDown size={14} className={`transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Desktop Dropdown */}
                    {isProfileOpen && (
                      <>
                        <div className="fixed inset-0 z-0" onClick={() => setIsProfileOpen(false)}></div>
                        <div className="absolute right-0 mt-2 w-48 bg-nexus-card border border-gray-700 rounded-xl shadow-2xl py-2 z-10 animate-fadeIn">
                            <button onClick={() => handleNavigate('profile')} className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition">
                              <UserIcon size={14} className="mr-2" /> Hồ sơ & Xác minh
                            </button>
                            <div className="border-t border-gray-700 my-1"></div>
                            <button onClick={onLogoutClick} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-900/20 transition">
                              <LogOut size={14} className="mr-2" /> Đăng xuất
                            </button>
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <button 
                  onClick={onLoginClick}
                  className="bg-nexus-accent hover:bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-bold transition shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  Đăng nhập / Đăng ký
                </button>
              )}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none transition"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-nexus-dark border-b border-gray-800 animate-slideDown">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => handleNavigate('home')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700">Trang chủ</button>
            <button onClick={() => handleNavigate('market')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700">Chợ Skin</button>
            <button onClick={() => handleNavigate('ranking')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700">Xếp hạng</button>
            {user?.role === 'admin' && (
              <button onClick={() => handleNavigate('admin')} className="block w-full text-left px-3 py-2 rounded-md text-base font-bold text-yellow-400 hover:bg-gray-700">Quản trị viên</button>
            )}
          </div>
          
          <div className="pt-4 pb-3 border-t border-gray-700">
            {user ? (
              <div className="px-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-nexus-accent flex items-center justify-center text-white font-bold uppercase">
                      {user.username[0]}
                    </div>
                    <div className="ml-3">
                      <div className="text-base font-medium text-white">{user.username}</div>
                      <div className="text-sm font-medium text-gray-400">{user.email}</div>
                    </div>
                  </div>
                  <div className="text-nexus-success font-bold text-sm">
                    {user.balance.toLocaleString()} đ
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleNavigate('profile')}
                    className="flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium text-gray-300 bg-gray-800 hover:bg-gray-700"
                  >
                    <UserIcon size={16} className="mr-2" /> Hồ sơ
                  </button>
                  <button 
                    onClick={onDepositClick}
                    className="flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium text-white bg-nexus-success hover:bg-green-600"
                  >
                    <Wallet size={16} className="mr-2" /> Nạp tiền
                  </button>
                </div>
                <button 
                  onClick={onLogoutClick}
                  className="w-full flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium text-red-400 bg-red-900/10 hover:bg-red-900/20"
                >
                  <LogOut size={16} className="mr-2" /> Đăng xuất
                </button>
              </div>
            ) : (
              <div className="px-5">
                <button 
                  onClick={onLoginClick}
                  className="w-full bg-nexus-accent hover:bg-blue-600 text-white px-4 py-2 rounded-md text-base font-medium shadow-lg"
                >
                  Đăng nhập / Đăng ký
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
