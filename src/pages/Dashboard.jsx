import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Download, 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  RefreshCw
} from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader';
import StatCard from '../components/cards/StatCard';
import ChartCard from '../components/charts/ChartCard';
import DonutChartCard from '../components/charts/DonutChartCard';
import FunnelChartCard from '../components/charts/FunnelChartCard';
import TableCard from '../components/tables/TableCard';
import ActivityCard from '../components/cards/ActivityCard';
import { cn } from '../utils/cn';
import { 
  dashboardStats, 
  salesPerformanceData, 
  leadSourcesData, 
  leadsPipelineData, 
  topAgents,
  recentActivities,
  retentionData
} from '../data/dashboardData';

const Dashboard = () => {
  // Column definitions for the Top Agents table
  const agentColumns = [
    { 
      header: 'Agent', 
      accessor: 'name',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-[10px] font-bold">
            {row.avatar}
          </div>
          <div>
            <p className="font-semibold text-slate-800">{row.name}</p>
          </div>
        </div>
      )
    },
    { header: 'Sales', accessor: 'sales', className: 'text-center', cellClassName: 'text-center font-medium' },
    { header: 'Revenue', accessor: 'revenue', className: 'text-right', cellClassName: 'text-right text-slate-900 font-semibold' }
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <SectionHeader 
        title="Insurance CRM Dashboard" 
        subtitle="Real-time performance tracking and agency intelligence."
        action={
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-all text-sm font-medium shadow-sm">
              <Calendar size={18} />
              June 2026
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all text-sm font-medium shadow-sm shadow-accent/20">
              <Download size={18} />
              Report
            </button>
          </div>
        }
      />

      {/* Row 1: 6 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Row 2: Sales Performance, Lead Sources, Top Agents */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-2">
          <ChartCard title="Sales Performance" subtitle="30-day inbound leads vs conversions.">
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10 }}
                    dy={10}
                    interval={2}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="leads" 
                    stroke="#6366f1" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorLeads)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="sales" 
                    stroke="#818cf8" 
                    strokeWidth={3}
                    fillOpacity={0}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
        <div className="xl:col-span-1">
          <DonutChartCard title="Lead Sources" data={leadSourcesData} />
        </div>
        <div className="xl:col-span-1">
          <TableCard 
            title="Top Agents" 
            data={topAgents} 
            columns={agentColumns} 
          />
        </div>
      </div>

      {/* Row 3: Recent Activities, Lead Funnel, Retention Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ActivityCard title="Recent Activities" activities={recentActivities} />
        </div>
        <div className="lg:col-span-1">
          <FunnelChartCard title="Leads Pipeline" data={leadsPipelineData} />
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Retention Summary</h3>
                <p className="text-sm text-slate-400">Current MTD retention metrics.</p>
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
                <RefreshCw size={18} />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4 flex-1">
              {retentionData.stats.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50/50 rounded-xl border border-slate-50 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-2 text-slate-400">
                    <item.icon size={16} />
                    <span className="text-xs font-medium uppercase tracking-wider">{item.label}</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <h4 className="text-xl font-bold text-slate-900">{item.value}</h4>
                    <span className={cn(
                      "text-[10px] font-bold px-1.5 py-0.5 rounded",
                      item.trend.startsWith('+') ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
                    )}>
                      {item.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-accent/5 rounded-xl border border-accent/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-accent uppercase tracking-tight">Retention Goal</p>
                  <p className="text-sm text-slate-600 font-medium">95% capacity reached this month.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
