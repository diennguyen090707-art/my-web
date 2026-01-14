export enum GameType {
  CS2 = 'CS2',
  DOTA2 = 'DOTA2',
  LOL = 'LOL'
}

export enum ItemStatus {
  PENDING_APPROVAL = 'pending_approval', // Chờ admin duyệt bài
  ON_SALE = 'on_sale',
  ESCROW = 'escrow', // Đã mua, tiền đang được tạm giữ
  SOLD = 'sold',
  REJECTED = 'rejected' // Bài đăng bị từ chối
}

export enum TradeMethod {
  BOT = 'BOT', 
  P2P = 'P2P' 
}

export enum VerificationStatus {
  UNVERIFIED = 'unverified',
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected'
}

export interface BankInfo {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface KYCImages {
  frontId: string;
  backId: string;
  face: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  balance: number;
  steamId?: string;
  role: 'user' | 'admin';
  inventory: Listing[];
  verificationStatus: VerificationStatus;
  bankInfo?: BankInfo;
  kycImages?: KYCImages;
}

export interface Listing {
  id: string;
  sellerId: string;
  sellerName: string;
  game: GameType;
  itemName: string;
  price: number;
  image: string;
  status: ItemStatus;
  tradeMethod: TradeMethod;
  float?: number; 
  rank?: string;  
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdraw' | 'buy' | 'sell';
  amount: number;
  status: 'pending' | 'success' | 'failed' | 'escrow';
  date: string;
  listingId?: string;
}

export interface SellerRank {
  id: string;
  username: string;
  totalSales: number;
  rank: number;
  avatar: string;
  reputation: number; 
  completedOrders: number;
  joinedDate: string;
}

export interface DailyStats {
  totalTransactions: number;
  totalVolume: number;
  successfulOrders: number;
  escrowVolume: number;
}