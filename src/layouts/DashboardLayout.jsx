import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { useAppContext } from '../context/AppContext';
import { cn } from '../utils/cn';

const DashboardLayout = () => {
  const { sidebarOpen } = useAppContext();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar - Dark theme as requested */}
      <Sidebar />

      <div className={cn(
        "flex flex-col flex-1 w-full overflow-y-auto transition-all duration-300 min-h-screen",
        sidebarOpen ? "md:pl-64" : "md:pl-20"
      )}>
        <Header />
        <main className="flex-1 bg-content-bg p-4 md:p-8">
          <div className="max-w-[1600px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
