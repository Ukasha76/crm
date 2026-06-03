import React from 'react';
import { 
  Plus, 
  Phone, 
  Bell, 
  MessageSquare,
  HelpCircle
} from 'lucide-react';
import ProfileDropdown from './ProfileDropdown';

const NavbarActions = () => {
  return (
    <div className="flex items-center gap-2 md:gap-4">
      {/* Create Button */}
      <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors shadow-sm shadow-accent/20">
        <Plus size={18} />
        <span className="text-sm font-medium">Create</span>
      </button>

      <div className="w-[1px] h-6 bg-slate-200 hidden md:block mx-2" />

      {/* Action Icons */}
      <div className="flex items-center gap-1">
        <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all relative">
          <Phone size={20} />
        </button>
        <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all relative">
          <MessageSquare size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white" />
        </button>
        <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
      </div>

      <div className="w-[1px] h-6 bg-slate-200 mx-2" />

      {/* Profile */}
      <ProfileDropdown />
    </div>
  );
};

export default NavbarActions;
