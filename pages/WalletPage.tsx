
import React, { useState } from 'react';
import { User, Transaction, TransactionType } from '../types';
import { Wallet, ArrowDownCircle, ArrowUpCircle, History, Landmark, CreditCard, Bitcoin } from 'lucide-react';

interface WalletPageProps {
  user: User;
  onUpdateUser: (user: User) => void;
}

const WalletPage: React.FC<WalletPageProps> = ({ user, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'withdraw' | 'history'>('overview');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');

  const transactions: Transaction[] = [
    { id: '1', type: TransactionType.EARN, amount: 250, date: '2023-10-24', status: 'completed' },
    { id: '2', type: TransactionType.EARN, amount: 50, date: '2023-10-23', status: 'completed' },
    { id: '3', type: TransactionType.REFERRAL, amount: 100, date: '2023-10-22', status: 'completed' },
  ];

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(withdrawAmount);
    if (amount > user.coins) {
      alert("Insufficient coins!");
      return;
    }
    // Simulate withdrawal request
    onUpdateUser({ ...user, coins: user.coins - amount });
    alert("Withdrawal request submitted successfully!");
    setWithdrawAmount('');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Wallet Balance Card */}
      <div className="bg-white rounded-3xl p-8 border shadow-sm relative overflow-hidden group">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-slate-500 font-medium mb-1">Available Coins</p>
            <div className="flex items-center space-x-3">
              <h2 className="text-4xl font-black text-slate-800">{user.coins.toLocaleString()}</h2>
              <div className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white shadow-inner">
                <Wallet size={16} />
              </div>
            </div>
            <p className="text-indigo-600 font-bold mt-2">≈ ${(user.coins / 1000).toFixed(2)} USD</p>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
              <ArrowDownCircle size={20} />
              <span>Deposit</span>
            </button>
            <button 
              onClick={() => setActiveTab('withdraw')}
              className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-slate-800 text-white rounded-2xl font-bold shadow-lg shadow-slate-200 hover:bg-slate-900 transition-all"
            >
              <ArrowUpCircle size={20} />
              <span>Withdraw</span>
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-8 text-slate-50 opacity-10 group-hover:scale-110 transition-transform duration-500">
           <Wallet size={120} />
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b flex space-x-8">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`pb-4 text-sm font-bold border-b-2 transition-all ${activeTab === 'overview' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          Overview
        </button>
        <button 
          onClick={() => setActiveTab('withdraw')}
          className={`pb-4 text-sm font-bold border-b-2 transition-all ${activeTab === 'withdraw' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          Withdraw
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`pb-4 text-sm font-bold border-b-2 transition-all ${activeTab === 'history' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          History
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center space-x-2">
              <Landmark size={18} className="text-indigo-600" />
              <span>Withdrawal Methods</span>
            </h4>
            <div className="space-y-3">
              <MethodItem icon={<CreditCard size={18} />} name="Easypaisa" info="Local Payment" />
              <MethodItem icon={<Bitcoin size={18} />} name="Binance" info="USDT (TRC20)" />
              <MethodItem icon={<ArrowUpCircle size={18} />} name="Payeer" info="Global Wallet" />
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center space-x-2">
              <History size={18} className="text-indigo-600" />
              <span>Recent Activity</span>
            </h4>
            <div className="space-y-4">
              {transactions.map(tx => (
                <div key={tx.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${tx.type === TransactionType.EARN ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'}`}>
                       {tx.type === TransactionType.EARN ? <ArrowDownCircle size={16} /> : <ArrowUpCircle size={16} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{tx.type}</p>
                      <p className="text-[10px] text-slate-400 font-medium uppercase">{tx.date}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-black ${tx.type === TransactionType.EARN ? 'text-emerald-600' : 'text-slate-800'}`}>
                    {tx.type === TransactionType.EARN ? '+' : '-'}{tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'withdraw' && (
        <div className="bg-white rounded-2xl p-8 border animate-in slide-in-from-bottom-4 duration-300">
           <h3 className="text-xl font-bold text-slate-800 mb-6">Withdraw Your Earnings</h3>
           <form onSubmit={handleWithdraw} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">Select Payment Method</label>
                  <select 
                    required
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full bg-slate-50 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                  >
                    <option value="">Choose a method...</option>
                    <option value="easypaisa">Easypaisa</option>
                    <option value="binance">Binance (USDT)</option>
                    <option value="payeer">Payeer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">Amount in Coins</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      required
                      placeholder="Min. 5000"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="w-full bg-slate-50 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-bold"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-1 pointer-events-none">
                       <span className="text-[10px] font-bold text-amber-500">COINS</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">Conversion: 1000 Coins = $1.00</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-600 mb-2">Withdrawal Details (Account/Wallet ID)</label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter your account number or wallet address"
                  className="w-full bg-slate-50 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                />
              </div>

              <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl">
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                  Withdrawal requests are typically processed within 24-48 hours. Ensure your account details are correct to avoid processing delays.
                </p>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
              >
                Request Withdrawal
              </button>
           </form>
        </div>
      )}
    </div>
  );
};

const MethodItem: React.FC<{ icon: React.ReactNode; name: string; info: string }> = ({ icon, name, info }) => (
  <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100">
    <div className="flex items-center space-x-3">
      <div className="text-slate-400">{icon}</div>
      <div>
        <p className="text-xs font-bold text-slate-700">{name}</p>
        <p className="text-[10px] text-slate-400">{info}</p>
      </div>
    </div>
    <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
  </div>
);

export default WalletPage;
