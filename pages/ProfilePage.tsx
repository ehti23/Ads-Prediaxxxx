
import React from 'react';
import { User } from '../types';
import { Mail, Calendar, Hash, ShieldCheck, ChevronRight, LogOut, Settings, Bell, HelpCircle } from 'lucide-react';

interface ProfilePageProps {
  user: User;
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onLogout }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="bg-white rounded-3xl p-8 border shadow-sm text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-4 text-white text-4xl font-black shadow-xl shadow-indigo-100 border-4 border-white">
            {user.name.charAt(0)}
          </div>
          <h2 className="text-2xl font-black text-slate-800">{user.name}</h2>
          <p className="text-slate-400 text-sm font-medium mb-6">Standard Member</p>
          
          <div className="flex items-center justify-center space-x-2 bg-emerald-50 text-emerald-600 w-fit mx-auto px-4 py-1.5 rounded-full border border-emerald-100 mb-8">
            <ShieldCheck size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Account Verified</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl text-left border border-slate-100">
               <div className="flex items-center text-slate-400 mb-1">
                 <Calendar size={14} className="mr-2" />
                 <span className="text-[10px] font-bold uppercase">Join Date</span>
               </div>
               <p className="text-sm font-bold text-slate-800">{user.joinDate}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl text-left border border-slate-100">
               <div className="flex items-center text-slate-400 mb-1">
                 <Hash size={14} className="mr-2" />
                 <span className="text-[10px] font-bold uppercase">Referral Code</span>
               </div>
               <p className="text-sm font-bold text-slate-800">{user.referralCode}</p>
            </div>
          </div>
        </div>
        <div className="absolute top-[-40px] left-[-40px] w-48 h-48 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden divide-y">
        <div className="p-4 bg-slate-50/50">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Account Settings</h3>
        </div>
        
        <SettingsItem icon={<Mail size={18} />} label="Email Address" value={user.email} />
        <SettingsItem icon={<Bell size={18} />} label="Notifications" value="Enabled" toggle />
        <SettingsItem icon={<Settings size={18} />} label="Security & Privacy" action />
        <SettingsItem icon={<HelpCircle size={18} />} label="Help Center & Support" action />
        
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-between p-5 hover:bg-red-50 transition-colors group"
        >
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-red-100 text-red-600 rounded-xl group-hover:bg-red-200 transition-colors">
              <LogOut size={18} />
            </div>
            <span className="font-bold text-slate-700 group-hover:text-red-700 transition-colors">Logout from Account</span>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </button>
      </div>

      <div className="text-center space-y-4">
         <div className="flex items-center justify-center space-x-6 text-xs text-slate-400 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600">Terms</a>
            <span className="text-slate-200">•</span>
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <span className="text-slate-200">•</span>
            <a href="#" className="hover:text-indigo-600">Contact</a>
         </div>
         <p className="text-[10px] text-slate-300 font-medium">Ads Predia v1.0.2 • Powered by Predia Group</p>
      </div>
    </div>
  );
};

interface SettingsItemProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  action?: boolean;
  toggle?: boolean;
}

const SettingsItem: React.FC<SettingsItemProps> = ({ icon, label, value, action, toggle }) => (
  <div className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors cursor-pointer">
    <div className="flex items-center space-x-4">
      <div className="p-2 bg-slate-100 text-slate-500 rounded-xl">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
        {value && <p className="text-sm font-bold text-slate-700">{value}</p>}
      </div>
    </div>
    {action && <ChevronRight size={18} className="text-slate-300" />}
    {toggle && (
       <div className="w-10 h-6 bg-indigo-600 rounded-full flex items-center px-1">
         <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
       </div>
    )}
  </div>
);

export default ProfilePage;
