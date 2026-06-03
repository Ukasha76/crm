import React, { useState } from 'react';
import { ChevronDown, User, Settings, LogOut } from 'lucide-react';
import { cn } from '../../utils/cn';

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 rounded-lg hover:bg-slate-100 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold ring-2 ring-white">
          JD
        </div>
        <div className="hidden lg:block text-left">
          <p className="text-sm font-semibold text-slate-700 leading-none">John Doe</p>
          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">Super Admin</p>
        </div>
        <ChevronDown size={14} className={cn("text-slate-400 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-20 animate-in fade-in zoom-in duration-150">
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
              <User size={16} />
              My Profile
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
              <Settings size={16} />
              Settings
            </button>
            <hr className="my-1 border-slate-100" />
            <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProfileDropdown;
