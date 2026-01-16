
import React from 'react';
import { User } from '../types';
import { Copy, Users, Gift, Share2, Award } from 'lucide-react';

const ReferralPage: React.FC<{ user: User }> = ({ user }) => {
  const referralLink = `https://adspredia.com/signup?ref=${user.referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    alert('Referral link copied!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-8 border shadow-sm text-center">
        <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
          <Gift size={40} />
        </div>
        <h2 className="text-2xl font-black text-slate-800 mb-2">Invite Friends, Earn Together</h2>
        <p className="text-slate-500 max-w-sm mx-auto mb-8">
          Share your referral link with your friends and earn 10% of every task they complete for life!
        </p>

        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1 bg-white border px-4 py-3 rounded-xl text-left overflow-hidden text-ellipsis whitespace-nowrap text-sm text-slate-600 font-medium">
            {referralLink}
          </div>
          <button 
            onClick={copyToClipboard}
            className="flex items-center justify-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all whitespace-nowrap"
          >
            <Copy size={18} />
            <span>Copy Link</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<Users className="text-indigo-600" />} label="Total Referrals" value={user.referralCount.toString()} />
        <StatCard icon={<Award className="text-amber-500" />} label="Referral Bonus" value="10%" />
        <StatCard icon={<Share2 className="text-emerald-600" />} label="Link Clicks" value="142" />
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Your Team Activity</h3>
          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">LIVE DATA</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Member</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Join Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Total Tasks</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Commission</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {user.referralCount > 0 ? (
                 <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">JD</div>
                      <span className="text-sm font-semibold text-slate-700">John Doe</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">Oct 15, 2023</td>
                    <td className="px-6 py-4 text-sm text-slate-700 font-bold">45</td>
                    <td className="px-6 py-4 text-sm text-emerald-600 font-bold">+225 Coins</td>
                 </tr>
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-400 font-medium italic">
                    No referrals yet. Start sharing your link to build your team!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center space-x-4">
    <div className="p-3 bg-slate-50 rounded-xl">{icon}</div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black text-slate-800 leading-tight">{value}</p>
    </div>
  </div>
);

export default ReferralPage;
