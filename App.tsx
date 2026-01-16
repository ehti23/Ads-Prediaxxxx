
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  LayoutList, 
  Wallet, 
  Users, 
  User as UserIcon, 
  LogOut, 
  Menu, 
  X,
  PlusCircle,
  Bell,
  CheckCircle2
} from 'lucide-react';
import { User, Task, Transaction, TransactionType } from './types';
import { INITIAL_TASKS } from './constants';
import Dashboard from './pages/Dashboard';
import TasksPage from './pages/TasksPage';
import WalletPage from './pages/WalletPage';
import ReferralPage from './pages/ReferralPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentTab, setCurrentTab] = useState('home');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);

  // Simulation of persistent data
  useEffect(() => {
    const savedUser = localStorage.getItem('ads_predia_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (name: string, email: string) => {
    const newUser: User = {
      name,
      email,
      coins: 250, // Welcome bonus
      referralCode: `PREDIA${Math.floor(Math.random() * 9999)}`,
      referralCount: 0,
      teamEarnings: 0,
      joinDate: new Date().toLocaleDateString()
    };
    setUser(newUser);
    localStorage.setItem('ads_predia_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ads_predia_user');
  };

  const addCoins = (amount: number) => {
    if (user) {
      const updatedUser = { ...user, coins: user.coins + amount };
      setUser(updatedUser);
      localStorage.setItem('ads_predia_user', JSON.stringify(updatedUser));
      setNotifications(prev => [...prev, `You earned ${amount} coins!`]);
    }
  };

  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'home': return <Dashboard user={user} />;
      case 'tasks': return <TasksPage onComplete={addCoins} />;
      case 'wallet': return <WalletPage user={user} onUpdateUser={setUser} />;
      case 'referral': return <ReferralPage user={user} />;
      case 'profile': return <ProfilePage user={user} onLogout={handleLogout} />;
      default: return <Dashboard user={user} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className={`hidden md:flex flex-col w-64 bg-indigo-900 text-white`}>
        <div className="p-6 flex items-center space-x-2">
          <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-indigo-900 font-bold">AP</div>
          <span className="text-xl font-bold tracking-tight">Ads Predia</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          <NavItem icon={<Home size={20} />} label="Home" active={currentTab === 'home'} onClick={() => setCurrentTab('home')} />
          <NavItem icon={<LayoutList size={20} />} label="Tasks" active={currentTab === 'tasks'} onClick={() => setCurrentTab('tasks')} />
          <NavItem icon={<Wallet size={20} />} label="Wallet" active={currentTab === 'wallet'} onClick={() => setCurrentTab('wallet')} />
          <NavItem icon={<Users size={20} />} label="Referrals" active={currentTab === 'referral'} onClick={() => setCurrentTab('referral')} />
          <NavItem icon={<UserIcon size={20} />} label="Profile" active={currentTab === 'profile'} onClick={() => setCurrentTab('profile')} />
        </nav>

        <div className="p-4 border-t border-indigo-800">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-red-300"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center md:hidden">
            <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-600">
              <Menu size={24} />
            </button>
            <span className="ml-3 font-bold text-indigo-900">Ads Predia</span>
          </div>
          
          <div className="hidden md:block">
            <h2 className="text-lg font-semibold text-slate-800 capitalize">{currentTab}</h2>
          </div>

          <div className="flex items-center space-x-4">
            <div className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-200 flex items-center space-x-2">
              <span className="font-bold text-sm">{user.coins.toLocaleString()}</span>
              <div className="w-4 h-4 bg-amber-400 rounded-full"></div>
            </div>
            <button className="p-2 text-slate-400 hover:text-indigo-600 relative">
              <Bell size={20} />
              {notifications.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </div>

        {/* Mobile Navigation (Bottom Bar) */}
        <nav className="md:hidden h-16 bg-white border-t flex items-center justify-around px-2 pb-safe">
          <MobileNavItem icon={<Home size={22} />} active={currentTab === 'home'} onClick={() => setCurrentTab('home')} />
          <MobileNavItem icon={<LayoutList size={22} />} active={currentTab === 'tasks'} onClick={() => setCurrentTab('tasks')} />
          <div className="mb-8 p-1 bg-white rounded-full">
            <button 
              onClick={() => setCurrentTab('tasks')}
              className="bg-indigo-600 text-white p-4 rounded-full shadow-lg shadow-indigo-200"
            >
              <PlusCircle size={24} />
            </button>
          </div>
          <MobileNavItem icon={<Wallet size={22} />} active={currentTab === 'wallet'} onClick={() => setCurrentTab('wallet')} />
          <MobileNavItem icon={<Users size={22} />} active={currentTab === 'referral'} onClick={() => setCurrentTab('referral')} />
        </nav>
      </main>

      {/* Mobile Drawer Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-50 transition-opacity"
          onClick={() => setSidebarOpen(false)}
        >
          <div 
            className="w-64 h-full bg-indigo-900 text-white flex flex-col transform translate-x-0 transition-transform"
            onClick={e => e.stopPropagation()}
          >
             <div className="p-6 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-indigo-900 font-bold">AP</div>
                <span className="text-xl font-bold">Ads Predia</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="p-1 hover:bg-white/10 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <nav className="flex-1 px-4 py-4 space-y-2">
              <NavItem icon={<Home size={20} />} label="Home" active={currentTab === 'home'} onClick={() => { setCurrentTab('home'); setSidebarOpen(false); }} />
              <NavItem icon={<LayoutList size={20} />} label="Tasks" active={currentTab === 'tasks'} onClick={() => { setCurrentTab('tasks'); setSidebarOpen(false); }} />
              <NavItem icon={<Wallet size={20} />} label="Wallet" active={currentTab === 'wallet'} onClick={() => { setCurrentTab('wallet'); setSidebarOpen(false); }} />
              <NavItem icon={<Users size={20} />} label="Referrals" active={currentTab === 'referral'} onClick={() => { setCurrentTab('referral'); setSidebarOpen(false); }} />
              <NavItem icon={<UserIcon size={20} />} label="Profile" active={currentTab === 'profile'} onClick={() => { setCurrentTab('profile'); setSidebarOpen(false); }} />
            </nav>
          </div>
        </div>
      )}

      {/* Notification Toast (Simple Implementation) */}
      {notifications.length > 0 && (
        <div className="fixed top-20 right-4 z-50 flex flex-col space-y-2">
          {notifications.map((msg, idx) => (
            <div key={idx} className="bg-white border-l-4 border-green-500 shadow-xl p-4 rounded-r-lg flex items-center space-x-3 animate-bounce">
              <CheckCircle2 className="text-green-500" size={20} />
              <p className="text-sm font-medium text-slate-800">{msg}</p>
              <button onClick={() => setNotifications([])} className="ml-4 text-slate-300 hover:text-slate-500">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-amber-400 text-indigo-900 font-semibold shadow-lg shadow-amber-400/20' 
        : 'text-indigo-100 hover:bg-white/10'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const MobileNavItem: React.FC<{ icon: React.ReactNode; active: boolean; onClick: () => void }> = ({ icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-3 rounded-xl transition-all ${active ? 'text-indigo-600' : 'text-slate-400'}`}
  >
    {icon}
  </button>
);

export default App;
