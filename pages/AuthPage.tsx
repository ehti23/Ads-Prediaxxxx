
import React, { useState } from 'react';
import { Mail, Lock, User as UserIcon, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface AuthPageProps {
  onLogin: (name: string, email: string) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(isLogin ? formData.email.split('@')[0] : formData.name, formData.email);
  };

  return (
    <div className="min-h-screen bg-indigo-950 flex flex-col md:flex-row">
      {/* Brand Section */}
      <div className="hidden md:flex flex-1 flex-col justify-center items-center p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-md">
          <div className="w-16 h-16 bg-amber-400 rounded-3xl flex items-center justify-center text-indigo-950 font-black text-3xl mb-8 shadow-2xl shadow-amber-400/20">AP</div>
          <h1 className="text-6xl font-black mb-6 leading-tight">Fastest way to earn online.</h1>
          <p className="text-xl text-indigo-200 mb-12">Join over 50,000+ users completing simple micro-tasks for rewards daily.</p>
          
          <div className="space-y-6">
            <Feature icon={<ShieldCheck className="text-emerald-400" />} text="Secure payments within 48 hours" />
            <Feature icon={<Zap className="text-amber-400" />} text="10% lifetime referral commission" />
          </div>
        </div>

        {/* Dynamic Background */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-400 rounded-full blur-[150px]"></div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 bg-white flex flex-col justify-center px-6 py-12 md:p-24 rounded-t-[40px] md:rounded-l-[40px] md:rounded-tr-none">
        <div className="max-w-sm mx-auto w-full">
          <div className="md:hidden flex flex-col items-center mb-10">
            <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center text-indigo-950 font-black text-xl mb-3">AP</div>
            <h1 className="text-2xl font-black text-indigo-950">Ads Predia</h1>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-800 mb-2">{isLogin ? 'Welcome Back' : 'Get Started'}</h2>
            <p className="text-slate-400 font-medium">Please enter your details to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all font-medium"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="email" 
                  required
                  placeholder="name@email.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
                {isLogin && <button type="button" className="text-xs font-bold text-indigo-600 hover:underline">Forgot?</button>}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all font-medium"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-100 flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-all transform hover:-translate-y-1"
            >
              <span>{isLogin ? 'Login to Account' : 'Create My Account'}</span>
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-slate-400 font-medium">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-indigo-600 font-bold hover:underline"
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Feature: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
    <div className="flex-shrink-0">{icon}</div>
    <span className="font-bold">{text}</span>
  </div>
);

export default AuthPage;
