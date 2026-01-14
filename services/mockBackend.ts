import { Listing, User, Transaction, ItemStatus, VerificationStatus, BankInfo, KYCImages, DailyStats } from '../types';
import { MOCK_LISTINGS, MOCK_USER } from '../constants';

// Initial Users DB with specific Admin requested
let usersDB: User[] = [
  { ...MOCK_USER, verificationStatus: VerificationStatus.VERIFIED },
  {
    id: 'admin_shark',
    username: 'helloworld',
    email: 'admin@nexus.com',
    balance: 0,
    role: 'admin',
    inventory: [],
    verificationStatus: VerificationStatus.VERIFIED
  }
];

// Existing listings start as ON_SALE
let listingsDB: Listing[] = [...MOCK_LISTINGS];
let transactionsDB: Transaction[] = [];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const MockBackend = {
  login: async (username: string, password?: string): Promise<User> => {
    await delay(800);
    const user = usersDB.find(u => u.username === username);
    if (!user) throw new Error("User not found");
    
    // Check specific admin credentials
    if (username === 'helloworld') {
      if (password === 'sharktank@1') {
        return user;
      } else {
        throw new Error("Invalid admin password");
      }
    }
    
    return user;
  },

  register: async (username: string, email: string): Promise<User> => {
    await delay(800);
    if (usersDB.find(u => u.username === username)) {
      throw new Error("Username already exists");
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      username,
      email,
      balance: 0,
      role: 'user',
      inventory: [],
      verificationStatus: VerificationStatus.UNVERIFIED
    };
    usersDB.push(newUser);
    return newUser;
  },

  submitKYC: async (userId: string, bankInfo: BankInfo, images: KYCImages): Promise<User> => {
    await delay(1500);
    const userIndex = usersDB.findIndex(u => u.id === userId);
    if (userIndex === -1) throw new Error("User not found");

    usersDB[userIndex].bankInfo = bankInfo;
    usersDB[userIndex].kycImages = images;
    usersDB[userIndex].verificationStatus = VerificationStatus.PENDING;

    return usersDB[userIndex];
  },

  getPendingVerifications: async (): Promise<User[]> => {
    await delay(500);
    return usersDB.filter(u => u.verificationStatus === VerificationStatus.PENDING);
  },

  verifyUser: async (userId: string, isApproved: boolean): Promise<User> => {
    await delay(800);
    const userIndex = usersDB.findIndex(u => u.id === userId);
    if (userIndex === -1) throw new Error("User not found");

    usersDB[userIndex].verificationStatus = isApproved 
      ? VerificationStatus.VERIFIED 
      : VerificationStatus.REJECTED;

    return usersDB[userIndex];
  },

  // --- Listing Approval Logic ---

  getListings: async (): Promise<Listing[]> => {
    await delay(300);
    return listingsDB.filter(item => item.status === ItemStatus.ON_SALE);
  },

  getPendingListings: async (): Promise<Listing[]> => {
    await delay(400);
    return listingsDB.filter(item => item.status === ItemStatus.PENDING_APPROVAL);
  },

  approveListing: async (listingId: string, isApproved: boolean): Promise<void> => {
    await delay(600);
    const itemIndex = listingsDB.findIndex(i => i.id === listingId);
    if (itemIndex !== -1) {
      listingsDB[itemIndex].status = isApproved ? ItemStatus.ON_SALE : ItemStatus.REJECTED;
    }
  },

  createListing: async (listing: Partial<Listing>): Promise<Listing> => {
    await delay(1000);
    const seller = usersDB.find(u => u.id === listing.sellerId);
    if (!seller || seller.verificationStatus !== VerificationStatus.VERIFIED) {
      throw new Error("You must be a Verified Seller to list items.");
    }
    
    const newItem: Listing = {
      id: `item_${Date.now()}`,
      sellerId: listing.sellerId!,
      sellerName: listing.sellerName!,
      game: listing.game!,
      itemName: listing.itemName!,
      price: listing.price!,
      image: listing.image!,
      status: ItemStatus.PENDING_APPROVAL, // Default status for new items
      tradeMethod: listing.tradeMethod!,
      createdAt: new Date().toISOString(),
      float: listing.float,
      rank: listing.rank
    };

    listingsDB.unshift(newItem); 
    return newItem;
  },

  // --- Escrow & Safe Transaction Logic ---

  buyItem: async (userId: string, itemId: string): Promise<{ success: boolean; message: string; newBalance: number }> => {
    await delay(800);
    const userIndex = usersDB.findIndex(u => u.id === userId);
    const itemIndex = listingsDB.findIndex(i => i.id === itemId);

    if (userIndex === -1 || itemIndex === -1) throw new Error("Invalid transaction data");

    const user = usersDB[userIndex];
    const item = listingsDB[itemIndex];

    if (item.status !== ItemStatus.ON_SALE) {
      return { success: false, message: "Item is no longer available", newBalance: user.balance };
    }

    if (user.balance < item.price) {
      return { success: false, message: "Insufficient balance.", newBalance: user.balance };
    }

    // SAFE TRANSACTION: Funds deducted from buyer, held in ESCROW (not credited to seller yet)
    usersDB[userIndex].balance -= item.price;
    listingsDB[itemIndex].status = ItemStatus.ESCROW;

    // Record Buyer Transaction
    transactionsDB.push({
      id: `tx_buy_${Date.now()}`,
      userId: userId,
      type: 'buy',
      amount: item.price,
      status: 'escrow', // Pending admin confirmation
      date: new Date().toISOString(),
      listingId: item.id
    });

    return { 
      success: true, 
      message: "Payment successful! Funds held in Escrow. Item pending delivery verification.", 
      newBalance: usersDB[userIndex].balance 
    };
  },

  getEscrowTransactions: async (): Promise<Listing[]> => {
    await delay(400);
    return listingsDB.filter(i => i.status === ItemStatus.ESCROW);
  },

  confirmSafeTransaction: async (listingId: string): Promise<void> => {
    await delay(800);
    const itemIndex = listingsDB.findIndex(i => i.id === listingId);
    if (itemIndex === -1) return;
    
    const item = listingsDB[itemIndex];
    if (item.status !== ItemStatus.ESCROW) return;

    // Mark Item as Sold
    listingsDB[itemIndex].status = ItemStatus.SOLD;

    // Update Buyer Transaction Status
    const txIndex = transactionsDB.findIndex(t => t.listingId === listingId && t.status === 'escrow');
    if (txIndex !== -1) {
      transactionsDB[txIndex].status = 'success';
    }

    // Release Funds to Seller
    const sellerIndex = usersDB.findIndex(u => u.id === item.sellerId);
    if (sellerIndex !== -1) {
      usersDB[sellerIndex].balance += item.price;
      transactionsDB.push({
        id: `tx_sell_${Date.now()}`,
        userId: item.sellerId,
        type: 'sell',
        amount: item.price,
        status: 'success',
        date: new Date().toISOString(),
        listingId: item.id
      });
    }
  },

  // --- Misc ---

  deposit: async (userId: string, amount: number): Promise<number> => {
    await delay(1000); 
    const userIndex = usersDB.findIndex(u => u.id === userId);
    if (userIndex === -1) throw new Error("User error");

    usersDB[userIndex].balance += amount;
    transactionsDB.push({
      id: `tx_dep_${Date.now()}`,
      userId: userId,
      type: 'deposit',
      amount: amount,
      status: 'success',
      date: new Date().toISOString()
    });
    return usersDB[userIndex].balance;
  },

  getHistory: async (userId: string): Promise<Transaction[]> => {
    await delay(300);
    return transactionsDB.filter(t => t.userId === userId).reverse();
  },

  getDailyStats: async (): Promise<DailyStats> => {
    await delay(500);
    const today = new Date().toDateString();
    const todaysTx = transactionsDB.filter(t => new Date(t.date).toDateString() === today);
    
    const successfulBuyTxs = todaysTx.filter(t => t.type === 'buy' && t.status === 'success');
    const escrowItems = listingsDB.filter(l => l.status === ItemStatus.ESCROW);
    
    return {
        totalTransactions: todaysTx.length,
        successfulOrders: successfulBuyTxs.length,
        totalVolume: successfulBuyTxs.reduce((acc, curr) => acc + curr.amount, 0),
        escrowVolume: escrowItems.reduce((acc, curr) => acc + curr.price, 0)
    };
  }
};