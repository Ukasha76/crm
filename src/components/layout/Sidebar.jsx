import React from "react";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  PhoneCall,
  UserSquare2,
  UserPlus,
  History,
  Truck,
  Scale,
  Briefcase,
  BadgeDollarSign,
  BarChart3,
  Megaphone,
  MessageCircle,
  CalendarCheck,
  LifeBuoy,
  Files,
  Settings,
  X,
  Bot,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import SidebarItem from "./SidebarItem";
import { cn } from "../../utils/cn";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Users, label: "Leads Center", href: "/leads" },
  { icon: ShieldCheck, label: "Clients / Policies", href: "/clients" },
  { icon: PhoneCall, label: "Sales & Dialer", href: "/sales" },
  { icon: UserSquare2, label: "Agents", href: "/agents" },
  { icon: UserPlus, label: "Recruiting", href: "/recruiting" },
  { icon: History, label: "Retention", href: "/retention" },
  { icon: Truck, label: "Carrier Management", href: "/carrier-management" },
  { icon: Scale, label: "Compliance", href: "/compliance" },
  { icon: Briefcase, label: "HR Management", href: "/hr" },
  { icon: BadgeDollarSign, label: "Finance", href: "/finance" },
  { icon: BarChart3, label: "Reports", href: "/reports" },
  { icon: Megaphone, label: "Marketing", href: "/marketing" },
  { icon: MessageCircle, label: "Communications", href: "/communications" },
  { icon: CalendarCheck, label: "Tasks & Calendar", href: "/tasks" },
  { icon: LifeBuoy, label: "Tickets & Support", href: "/support" },
  { icon: Files, label: "Documents", href: "/documents" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

const Sidebar = () => {
  const { sidebarOpen, setSidebarOpen } = useAppContext();

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300",
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-screen z-50 bg-gradient-to-b from-sidebar-start to-sidebar-end text-white transition-all duration-300 flex flex-col",
          sidebarOpen ? "w-64" : "w-20 -translate-x-full md:translate-x-0",
        )}
      >
        {/* Logo Section */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/10">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-white">IA</span>
            </div>
            {sidebarOpen && (
              <span className="font-bold text-lg truncate">InsureCRM</span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <SidebarItem
                key={item.label}
                {...item}
                collapsed={!sidebarOpen}
              />
            ))}
          </nav>
        </div>

        {/* AI Assistant Card */}
        {sidebarOpen && (
          <div className="p-4 mx-4 mb-6 bg-white/5 border border-white/10 rounded-xl relative overflow-hidden group">
            <div className="absolute -right-2 -top-2 opacity-20 group-hover:opacity-40 transition-opacity">
              <Bot size={60} className="text-accent" />
            </div>
            <div className="relative z-10">
              <h4 className="text-sm font-semibold text-white mb-1">
                AI Assistant
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                Optimize your agency with AI insights.
              </p>
              <button className="w-full py-2 bg-accent hover:bg-accent/90 text-white text-xs font-medium rounded-lg transition-colors">
                Quick Action
              </button>
            </div>
          </div>
        )}

        {!sidebarOpen && (
          <div className="p-4 flex justify-center">
            <button className="w-10 h-10 bg-accent hover:bg-accent/90 text-white rounded-lg flex items-center justify-center transition-colors">
              <Bot size={20} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
