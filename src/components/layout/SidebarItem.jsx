import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../utils/cn';

const SidebarItem = ({ icon: Icon, label, href, collapsed }) => {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
          isActive
            ? "bg-accent text-white"
            : "text-slate-400 hover:bg-white/10 hover:text-white"
        )
      }
    >
      <div className="flex-shrink-0">
        <Icon size={20} />
      </div>
      {!collapsed && (
        <span className="text-sm font-medium whitespace-nowrap overflow-hidden">
          {label}
        </span>
      )}
      
      {collapsed && (
        <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
          {label}
        </div>
      )}
    </NavLink>
  );
};

export default SidebarItem;
