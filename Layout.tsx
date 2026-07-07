
import React from 'react';
import { Icons } from '../constants';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeUser: User;
  onLogout: () => void;
  onUserSwitch: (role: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeUser, onLogout, onUserSwitch }) => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-xl">Z</span>
          </div>
          <span className="text-xl font-bold text-white tracking-tight">ZenTrack</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg bg-blue-600/10 text-blue-400 group">
            <Icons.Layout />
            <span className="font-medium">Dashboard</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors">
            <Icons.CheckSquare />
            <span className="font-medium">My Tasks</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors">
            <Icons.Users />
            <span className="font-medium">Team</span>
          </a>
        </nav>

        <div className="p-4 bg-slate-800/50 mt-auto border-t border-slate-700">
          <div className="flex items-center space-x-3 mb-4">
            <img src={activeUser.avatar} className="w-10 h-10 rounded-full border-2 border-blue-500" />
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{activeUser.name}</p>
              <p className="text-xs text-slate-400 truncate">{activeUser.role}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 mb-4">
            <button onClick={() => onUserSwitch('Admin')} className="text-[10px] bg-slate-700 hover:bg-slate-600 p-1 rounded">Admin</button>
            <button onClick={() => onUserSwitch('Developer')} className="text-[10px] bg-slate-700 hover:bg-slate-600 p-1 rounded">Dev</button>
            <button onClick={() => onUserSwitch('Viewer')} className="text-[10px] bg-slate-700 hover:bg-slate-600 p-1 rounded">Viewer</button>
          </div>
          <button onClick={onLogout} className="w-full px-4 py-2 text-sm bg-slate-700 hover:bg-red-600/20 hover:text-red-400 rounded-lg transition-colors font-medium">
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center max-w-xl w-full">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <Icons.Search />
              </span>
              <input 
                type="text" 
                placeholder="Search across all projects..." 
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm transition-all"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors relative">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
               <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
