import React from 'react';
import { Transaction } from '../types';
import { ArrowDownLeft, ArrowUpRight, ShoppingCart, Clock, CheckCircle } from 'lucide-react';

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'deposit': return <ArrowDownLeft className="text-green-500" size={18} />;
      case 'withdraw': return <ArrowUpRight className="text-red-500" size={18} />;
      case 'buy': return <ShoppingCart className="text-blue-500" size={18} />;
      case 'sell': return <ArrowUpRight className="text-nexus-gold" size={18} />;
      default: return <Clock className="text-gray-500" size={18} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-nexus-success';
      case 'pending': return 'text-yellow-500';
      case 'failed': return 'text-nexus-danger';
      default: return 'text-gray-500';
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-gray-500 bg-gray-800/30 rounded-lg border border-gray-700 border-dashed">
        <Clock size={48} className="mb-2 opacity-50" />
        <p>No transactions found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-700">
      <table className="w-full text-left text-sm text-gray-400">
        <thead className="bg-gray-800 text-gray-200 uppercase font-medium">
          <tr>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Details</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700 bg-gray-900/50">
          {transactions.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-800/50 transition">
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-full border border-gray-700 bg-gray-800/80`}>
                    {getTypeIcon(tx.type)}
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                 <span className="block text-white capitalize font-medium">{tx.type}</span>
                 <span className="text-xs text-gray-500">ID: {tx.id.slice(-6)}</span>
              </td>
              <td className={`px-4 py-3 font-mono font-medium text-base ${tx.type === 'deposit' || tx.type === 'sell' ? 'text-green-400' : 'text-white'}`}>
                {tx.type === 'deposit' || tx.type === 'sell' ? '+' : '-'}{tx.amount.toLocaleString()} đ
              </td>
              <td className="px-4 py-3">
                <span className={`flex items-center gap-1 ${getStatusColor(tx.status)} bg-opacity-10 px-2 py-1 rounded-full w-fit bg-current text-xs font-bold`}>
                  {tx.status === 'success' ? <CheckCircle size={12} /> : <Clock size={12} />}
                  <span className="capitalize">{tx.status}</span>
                </span>
              </td>
              <td className="px-4 py-3 text-right text-gray-500">
                {new Date(tx.date).toLocaleDateString()} <br/>
                <span className="text-xs">{new Date(tx.date).toLocaleTimeString()}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};