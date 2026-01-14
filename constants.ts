import { GameType, ItemStatus, Listing, TradeMethod, SellerRank, User, VerificationStatus } from './types';

export const MOCK_USER: User = {
  id: 'user_123',
  username: 'ProGamerVN',
  email: 'demo@nexus.com',
  balance: 5000000, // VND
  role: 'user',
  inventory: [],
  verificationStatus: VerificationStatus.UNVERIFIED
};

const getGameColorHex = (game: GameType) => {
  switch(game) {
    case GameType.CS2: return 'd97706'; // Darker Gold/Orange for contrast
    case GameType.DOTA2: return 'b91c1c'; // Darker Red
    case GameType.LOL: return '0369a1'; // Darker Blue
    default: return '475569';
  }
};

// Helper to generate listings with dynamic images containing item names
const createListing = (id: string, game: GameType, name: string, price: number, seller: string, type: TradeMethod, imageSeed: string, extra?: any): Listing => {
  // Simplify name for image text to avoid clutter
  const shortName = name.split(' (')[0].split(' - ')[0]; 
  const color = getGameColorHex(game);
  
  // Using placehold.co to generate images with text matching the item name
  // Background: Dark Slate (1e293b), Text: Game Color
  const image = `https://placehold.co/600x400/1e293b/${color}?text=${encodeURIComponent(shortName)}&font=roboto`;

  return {
    id,
    sellerId: `seller_${seller}`,
    sellerName: seller,
    game,
    itemName: name,
    price,
    image,
    status: ItemStatus.ON_SALE,
    tradeMethod: type,
    createdAt: new Date().toISOString(),
    ...extra
  };
};

const CS2_ITEMS: Listing[] = [
  createListing('cs_1', GameType.CS2, 'AK-47 | Asiimov (Field-Tested)', 1200000, 'SkinBaron', TradeMethod.BOT, 'ak_asiimov', { float: 0.25 }),
  createListing('cs_2', GameType.CS2, 'AWP | Dragon Lore (Factory New)', 150000000, 'SniperWolf', TradeMethod.BOT, 'awp_dlore', { float: 0.01 }),
  createListing('cs_3', GameType.CS2, 'Karambit | Doppler (Sapphire)', 250000000, 'KnifeKing', TradeMethod.P2P, 'karambit_sapphire', { float: 0.008 }),
  createListing('cs_4', GameType.CS2, 'M4A4 | Howl (Minimal Wear)', 85000000, 'Collector99', TradeMethod.BOT, 'm4_howl', { float: 0.09 }),
  createListing('cs_5', GameType.CS2, 'Sport Gloves | Pandora\'s Box (FT)', 45000000, 'GloveLove', TradeMethod.P2P, 'gloves_pandora', { float: 0.22 }),
  createListing('cs_6', GameType.CS2, 'Butterfly Knife | Fade (99%)', 65000000, 'KnifeKing', TradeMethod.BOT, 'bfk_fade', { float: 0.03 }),
  createListing('cs_7', GameType.CS2, 'AK-47 | Wild Lotus (Field-Tested)', 180000000, 'RareSkinsVN', TradeMethod.P2P, 'ak_lotus', { float: 0.20 }),
  createListing('cs_8', GameType.CS2, 'AWP | Gungnir (Field-Tested)', 120000000, 'NorseGod', TradeMethod.BOT, 'awp_gungnir', { float: 0.28 }),
  createListing('cs_9', GameType.CS2, 'M9 Bayonet | Crimson Web (MW)', 35000000, 'WebMaster', TradeMethod.P2P, 'm9_crimson', { float: 0.12 }),
  createListing('cs_10', GameType.CS2, 'Desert Eagle | Blaze (FN)', 15000000, 'JuanDeag', TradeMethod.BOT, 'deagle_blaze', { float: 0.02 }),
  createListing('cs_11', GameType.CS2, 'Glock-18 | Fade (Full Fade)', 32000000, 'PistolPro', TradeMethod.BOT, 'glock_fade', { float: 0.01 }),
  createListing('cs_12', GameType.CS2, 'USP-S | Kill Confirmed (FN)', 4500000, 'HeadshotMachine', TradeMethod.BOT, 'usp_kill', { float: 0.05 }),
  createListing('cs_13', GameType.CS2, 'M4A1-S | Blue Phosphor (FN)', 18000000, 'BlueGem', TradeMethod.P2P, 'm4a1_blue', { float: 0.005 }),
  createListing('cs_14', GameType.CS2, 'AK-47 | Gold Arabesque (BS)', 25000000, 'Dust2King', TradeMethod.BOT, 'ak_gold', { float: 0.55 }),
  createListing('cs_15', GameType.CS2, 'AWP | The Prince (FT)', 42000000, 'Royalty', TradeMethod.P2P, 'awp_prince', { float: 0.23 }),
  createListing('cs_16', GameType.CS2, 'Talon Knife | Marble Fade (FN)', 12000000, 'Spinner', TradeMethod.BOT, 'talon_marble', { float: 0.03 }),
  createListing('cs_17', GameType.CS2, 'Skeleton Knife | Fade (FN)', 28000000, 'Boneyard', TradeMethod.P2P, 'skeleton_fade', { float: 0.02 }),
  createListing('cs_18', GameType.CS2, 'Driver Gloves | King Snake (MW)', 22000000, 'SnakeBite', TradeMethod.BOT, 'gloves_king', { float: 0.14 }),
  createListing('cs_19', GameType.CS2, 'AK-47 | Fire Serpent (FT)', 14000000, 'AztecWarrior', TradeMethod.BOT, 'ak_fire', { float: 0.25 }),
  createListing('cs_20', GameType.CS2, 'AWP | Medusa (WW)', 38000000, 'Gorgon', TradeMethod.P2P, 'awp_medusa', { float: 0.40 }),
];

const DOTA2_ITEMS: Listing[] = [
  createListing('dota_1', GameType.DOTA2, 'Dragonclaw Hook', 8500000, 'DotaTrader', TradeMethod.BOT, 'dc_hook'),
  createListing('dota_2', GameType.DOTA2, 'Mace of Aeons', 6500000, 'VoidMain', TradeMethod.BOT, 'mace_aeons'),
  createListing('dota_3', GameType.DOTA2, 'Golden Baby Roshan', 45000000, 'RoshanHunter', TradeMethod.P2P, 'baby_roshan'),
  createListing('dota_4', GameType.DOTA2, 'Alpine Stalker\'s Set', 25000000, 'UrsaWarrior', TradeMethod.P2P, 'alpine_set'),
  createListing('dota_5', GameType.DOTA2, 'Legacy Ethereal Flames Wardog', 150000000, 'CourierCollector', TradeMethod.P2P, 'wardog'),
  createListing('dota_6', GameType.DOTA2, 'Crimson Edge of the Lost Order', 8000000, 'JuggernautFan', TradeMethod.BOT, 'crimson_jugg'),
  createListing('dota_7', GameType.DOTA2, 'Arcana: Fiery Soul of the Slayer', 650000, 'LinaMain', TradeMethod.BOT, 'arcana_lina'),
  createListing('dota_8', GameType.DOTA2, 'Arcana: Manifold Paradox', 700000, 'PAMain', TradeMethod.BOT, 'arcana_pa'),
  createListing('dota_9', GameType.DOTA2, 'Arcana: Frost Avalanche', 680000, 'CMFan', TradeMethod.BOT, 'arcana_cm'),
  createListing('dota_10', GameType.DOTA2, 'Arcana: Bladeform Legacy', 750000, 'JuggMain', TradeMethod.BOT, 'arcana_jugg'),
  createListing('dota_11', GameType.DOTA2, 'Dark Artistry Cape', 2500000, 'InvokerGod', TradeMethod.BOT, 'dark_artistry'),
  createListing('dota_12', GameType.DOTA2, 'Kantusa the Script Sword', 1200000, 'JuggLover', TradeMethod.BOT, 'kantusa'),
  createListing('dota_13', GameType.DOTA2, 'Rotten Stache', 900000, 'PudgeHooker', TradeMethod.BOT, 'rotten_stache'),
  createListing('dota_14', GameType.DOTA2, 'Timebreaker', 850000, 'VoidTraveler', TradeMethod.BOT, 'timebreaker'),
  createListing('dota_15', GameType.DOTA2, 'Scythe of Ice', 1500000, 'NatureProphet', TradeMethod.BOT, 'scythe_ice'),
  createListing('dota_16', GameType.DOTA2, 'Monarch Bow', 2800000, 'DrowRanger', TradeMethod.BOT, 'monarch_bow'),
  createListing('dota_17', GameType.DOTA2, 'Axe of Phractos', 3500000, 'AxeKing', TradeMethod.BOT, 'axe_phractos'),
  createListing('dota_18', GameType.DOTA2, 'Demon Eater (SF Arcana)', 600000, 'ShadowFiend', TradeMethod.BOT, 'sf_arcana'),
  createListing('dota_19', GameType.DOTA2, 'Tempest Helm of the Thundergod', 620000, 'ZeusGod', TradeMethod.BOT, 'zeus_arcana'),
  createListing('dota_20', GameType.DOTA2, 'Golden Gravelmaw', 4200000, 'EarthShaker', TradeMethod.BOT, 'gravelmaw'),
];

const LOL_ITEMS: Listing[] = [
  createListing('lol_1', GameType.LOL, 'Acc Diamond I - Full Champ - 200 Skins', 2500000, 'LoLSmurf', TradeMethod.P2P, 'lol_diamond', { rank: 'Diamond I' }),
  createListing('lol_2', GameType.LOL, 'Acc Challenger - 1200 LP - Top 50', 15000000, 'ProPlayerKR', TradeMethod.P2P, 'lol_challenger', { rank: 'Challenger' }),
  createListing('lol_3', GameType.LOL, 'Acc Grandmaster - 80% Winrate Smurf', 5500000, 'SmurfGod', TradeMethod.P2P, 'lol_gm', { rank: 'Grandmaster' }),
  createListing('lol_4', GameType.LOL, 'Acc Silver IV - Yasuo 1M Mastery', 50000, 'YasuoMain', TradeMethod.P2P, 'lol_yasuo', { rank: 'Silver IV' }),
  createListing('lol_5', GameType.LOL, 'Acc Unranked - Lvl 30 - 50k BE', 150000, 'LevelingService', TradeMethod.P2P, 'lol_unranked', { rank: 'Unranked' }),
  createListing('lol_6', GameType.LOL, 'Rare Acc - PAX Twisted Fate', 25000000, 'CollectorRare', TradeMethod.P2P, 'lol_pax_tf', { rank: 'Gold II' }),
  createListing('lol_7', GameType.LOL, 'Rare Acc - Black Alistar', 18000000, 'CollectorRare', TradeMethod.P2P, 'lol_black_ali', { rank: 'Platinum IV' }),
  createListing('lol_8', GameType.LOL, 'Rare Acc - King Rammus', 5000000, 'BetaPlayer', TradeMethod.P2P, 'lol_rammus', { rank: 'Silver I' }),
  createListing('lol_9', GameType.LOL, 'Acc All Skins Unlocked', 45000000, 'WhaleAccount', TradeMethod.P2P, 'lol_all_skins', { rank: 'Emerald III' }),
  createListing('lol_10', GameType.LOL, 'OTP Riven - 2.5M Mastery', 800000, 'RivenGod', TradeMethod.P2P, 'lol_riven', { rank: 'Diamond IV' }),
  createListing('lol_11', GameType.LOL, 'Acc Emerald 2 - High MMR', 900000, 'EloBooster', TradeMethod.P2P, 'lol_emerald', { rank: 'Emerald II' }),
  createListing('lol_12', GameType.LOL, 'Acc Platinum 4 - Hand Leveled', 400000, 'SafeSeller', TradeMethod.P2P, 'lol_plat', { rank: 'Platinum IV' }),
  createListing('lol_13', GameType.LOL, 'Acc Gold 1 - Victorious Skins S2-S13', 3500000, 'VeteranPlayer', TradeMethod.P2P, 'lol_gold_vic', { rank: 'Gold I' }),
  createListing('lol_14', GameType.LOL, 'Skin Gift: DJ Sona', 550000, 'GiftShop', TradeMethod.P2P, 'skin_dj_sona', { rank: 'Gift' }),
  createListing('lol_15', GameType.LOL, 'Skin Gift: Elementalist Lux', 550000, 'GiftShop', TradeMethod.P2P, 'skin_lux', { rank: 'Gift' }),
  createListing('lol_16', GameType.LOL, 'Skin Gift: Spirit Guard Udyr', 550000, 'GiftShop', TradeMethod.P2P, 'skin_udyr', { rank: 'Gift' }),
  createListing('lol_17', GameType.LOL, 'Skin Gift: Pulsefire Ezreal', 550000, 'GiftShop', TradeMethod.P2P, 'skin_ezreal', { rank: 'Gift' }),
  createListing('lol_18', GameType.LOL, 'Acc Master Tier - EUW Server', 4500000, 'EUWBooster', TradeMethod.P2P, 'lol_master_euw', { rank: 'Master' }),
  createListing('lol_19', GameType.LOL, 'Acc Korean Server - Verified Lvl 30', 2000000, 'KRImport', TradeMethod.P2P, 'lol_kr', { rank: 'Unranked' }),
  createListing('lol_20', GameType.LOL, 'Acc Iron 4 - Smurf Ready', 250000, 'IronKing', TradeMethod.P2P, 'lol_iron', { rank: 'Iron IV' }),
];

export const MOCK_LISTINGS: Listing[] = [
  ...CS2_ITEMS,
  ...DOTA2_ITEMS,
  ...LOL_ITEMS
];

export const MOCK_RANKING: SellerRank[] = [
  { 
    id: 's1',
    username: 'ShopVipPro', 
    totalSales: 150000000, 
    rank: 1,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ShopVipPro',
    reputation: 5.0,
    completedOrders: 1250,
    joinedDate: '2023-01-15'
  },
  { 
    id: 's2',
    username: 'SkinMaster', 
    totalSales: 89000000, 
    rank: 2,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SkinMaster',
    reputation: 4.9,
    completedOrders: 890,
    joinedDate: '2023-03-10'
  },
  { 
    id: 's3',
    username: 'Gamer123', 
    totalSales: 45000000, 
    rank: 3,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Gamer123',
    reputation: 4.8,
    completedOrders: 450,
    joinedDate: '2023-05-20'
  },
  { 
    id: 's4',
    username: 'CheapSkinsVN', 
    totalSales: 22000000, 
    rank: 4,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CheapSkinsVN',
    reputation: 4.7,
    completedOrders: 210,
    joinedDate: '2023-06-01'
  },
  { 
    id: 's5',
    username: 'DotaKing', 
    totalSales: 15000000, 
    rank: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DotaKing',
    reputation: 4.5,
    completedOrders: 150,
    joinedDate: '2023-07-15'
  },
];