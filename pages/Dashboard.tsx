
import React from 'react';
import { User } from '../types';
import { TrendingUp, Coins, Users as UsersIcon, Layout } from 'lucide-react';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold mb-1">Welcome back, {user.name}! 👋</h1>
          <p className="text-indigo-100 mb-6">Complete micro-tasks and earn your rewards today.</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <p className="text-indigo-200 text-sm font-medium">Your Coins</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-2xl font-bold">{user.coins.toLocaleString()}</span>
                <div className="w-5 h-5 bg-amber-400 rounded-full shadow-inner"></div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <p className="text-indigo-200 text-sm font-medium">Est. Value</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-2xl font-bold">${(user.coins / 1000).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-40px] left-[-20px] w-32 h-32 bg-indigo-400/10 rounded-full blur-2xl"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Coins className="text-amber-500" />} label="Daily Earnings" value="450" trend="+12%" />
        <StatCard icon={<Layout className="text-indigo-500" />} label="Completed Tasks" value="24" trend="+5" />
        <StatCard icon={<UsersIcon className="text-emerald-500" />} label="Team Size" value={user.referralCount.toString()} trend="New" />
        <StatCard icon={<TrendingUp className="text-rose-500" />} label="Team Earnings" value={`${user.teamEarnings.toLocaleString()}`} trend="+85" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-800 text-lg">Quick Guide</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-3">
              <span className="font-bold text-lg">1</span>
            </div>
            <h4 className="font-semibold text-slate-800 mb-1">Pick a Task</h4>
            <p className="text-xs text-slate-500">Select tasks from various social media categories.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-3">
              <span className="font-bold text-lg">2</span>
            </div>
            <h4 className="font-semibold text-slate-800 mb-1">Submit Proof</h4>
            <p className="text-xs text-slate-500">Upload screenshot or provide link as evidence.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-3">
              <span className="font-bold text-lg">3</span>
            </div>
            <h4 className="font-semibold text-slate-800 mb-1">Get Coins</h4>
            <p className="text-xs text-slate-500">Once approved, coins are added to your wallet.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; trend: string }> = ({ icon, label, value, trend }) => (
  <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-3">
      <div className="p-2 rounded-xl bg-slate-50">{icon}</div>
      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${trend.includes('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'}`}>
        {trend}
      </span>
    </div>
    <h4 className="text-slate-500 text-xs font-medium uppercase tracking-wider">{label}</h4>
    <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
  </div>
);

export default Dashboard;
