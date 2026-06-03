import React from 'react';
import { Menu, ChevronRight } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import SearchBar from '../common/SearchBar';
import NavbarActions from '../common/NavbarActions';
import { cn } from '../../utils/cn';

const Header = () => {
  const { sidebarOpen, setSidebarOpen } = useAppContext();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 md:px-6">
      <div className="flex flex-1 items-center justify-between">
        {/* Left Side: Toggle & Search */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"
          >
            {sidebarOpen ? <Menu size={20} /> : <ChevronRight size={20} />}
          </button>
          
          <SearchBar />
        </div>

        {/* Right Side: Actions */}
        <NavbarActions />
      </div>
    </header>
  );
};

export default Header;
