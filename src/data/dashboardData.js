import { 
  Users, 
  Phone, 
  FileText, 
  CheckCircle, 
  DollarSign, 
  UserPlus, 
  TrendingUp, 
  Clock, 
  AlertCircle, 
  ShieldCheck 
} from 'lucide-react';

// 1. Dashboard Stats
export const dashboardStats = [
  {
    id: 'total-leads',
    title: 'Total Leads',
    value: '486',
    icon: Users,
    growthPercentage: 12.5,
    growthType: 'increase',
  },
  {
    id: 'leads-contacted',
    title: 'Leads Contacted',
    value: '213',
    icon: Phone,
    growthPercentage: 8.2,
    growthType: 'increase',
  },
  {
    id: 'quotes-sent',
    title: 'Quotes Sent',
    value: '75',
    icon: FileText,
    growthPercentage: 4.1,
    growthType: 'increase',
  },
  {
    id: 'applications',
    title: 'Applications',
    value: '32',
    icon: UserPlus,
    growthPercentage: 2.4,
    growthType: 'decrease',
  },
  {
    id: 'policies-issued',
    title: 'Policies Issued',
    value: '18',
    icon: CheckCircle,
    growthPercentage: 15.3,
    growthType: 'increase',
  },
  {
    id: 'revenue-mtd',
    title: 'Revenue MTD',
    value: '$96,350',
    icon: DollarSign,
    growthPercentage: 18.7,
    growthType: 'increase',
  }
];

// 2. Sales Performance (30 Days)
const generate30DayData = () => {
  const data = [];
  const baseLeads = 15;
  const baseSales = 2;
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dayName = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    // Create some variance for realism
    const leadVariance = Math.floor(Math.random() * 10) - 5;
    const saleVariance = Math.floor(Math.random() * 4) - 2;
    
    data.push({
      name: dayName,
      leads: Math.max(5, baseLeads + leadVariance + (i % 7 === 0 ? 8 : 0)), // Higher on Mondays
      sales: Math.max(0, baseSales + saleVariance + (i % 7 === 4 ? 3 : 0)), // Higher on Fridays
    });
  }
  return data;
};

export const salesPerformanceData = generate30DayData();

// 3. Lead Sources Distribution
export const leadSourcesData = [
  { name: 'Live Transfers', value: 35, color: '#6366f1' },
  { name: 'Facebook Ads', value: 25, color: '#818cf8' },
  { name: 'Google Ads', value: 20, color: '#a5b4fc' },
  { name: 'Website', value: 10, color: '#c7d2fe' },
  { name: 'Referrals', value: 7, color: '#e0e7ff' },
  { name: 'Other', value: 3, color: '#f5f3ff' },
];

// 4. Top Agents
export const topAgents = [
  { id: 1, name: 'Maria Garcia', sales: 42, revenue: '$124,500', efficiency: '94%', avatar: 'MG' },
  { id: 2, name: 'John Smith', sales: 38, revenue: '$112,000', efficiency: '88%', avatar: 'JS' },
  { id: 3, name: 'David Wilson', sales: 31, revenue: '$98,400', efficiency: '82%', avatar: 'DW' },
  { id: 4, name: 'Sarah Davis', sales: 29, revenue: '$85,200', efficiency: '91%', avatar: 'SD' },
  { id: 5, name: 'Michael Lee', sales: 24, revenue: '$72,100', efficiency: '79%', avatar: 'ML' },
];

// 5. Recent CRM Activities (10)
export const recentActivities = [
  {
    id: 1,
    user: 'Maria Garcia',
    action: 'issued a new policy for',
    target: 'Robert Fox',
    time: '5 mins ago',
    type: 'sale',
    icon: CheckCircle,
    color: 'bg-emerald-500'
  },
  {
    id: 2,
    user: 'John Smith',
    action: 'sent a Life Insurance quote to',
    target: 'Jane Cooper',
    time: '18 mins ago',
    type: 'quote',
    icon: FileText,
    color: 'bg-blue-500'
  },
  {
    id: 3,
    user: 'System',
    action: 'assigned 5 new Facebook leads to',
    target: 'David Wilson',
    time: '1 hour ago',
    type: 'assignment',
    icon: Users,
    color: 'bg-indigo-500'
  },
  {
    id: 4,
    user: 'Sarah Davis',
    action: 'scheduled a follow-up call with',
    target: 'Cameron Williamson',
    time: '2 hours ago',
    type: 'callback',
    icon: Clock,
    color: 'bg-amber-500'
  },
  {
    id: 5,
    user: 'Michael Lee',
    action: 'marked lead as unreachable:',
    target: 'Guy Hawkins',
    time: '3 hours ago',
    type: 'status',
    icon: AlertCircle,
    color: 'bg-rose-500'
  },
  {
    id: 6,
    user: 'Maria Garcia',
    action: 'updated coverage details for',
    target: 'Leslie Alexander',
    time: '4 hours ago',
    type: 'update',
    icon: ShieldCheck,
    color: 'bg-purple-500'
  },
  {
    id: 7,
    user: 'John Smith',
    action: 'completed application for',
    target: 'Wade Warren',
    time: '5 hours ago',
    type: 'application',
    icon: UserPlus,
    color: 'bg-cyan-500'
  },
  {
    id: 8,
    user: 'System',
    action: 'flagged policy for renewal:',
    target: 'Kristin Watson',
    time: '6 hours ago',
    type: 'system',
    icon: TrendingUp,
    color: 'bg-slate-500'
  },
  {
    id: 9,
    user: 'David Wilson',
    action: 'left a voicemail for',
    target: 'Eleanor Pena',
    time: 'Yesterday',
    type: 'call',
    icon: Phone,
    color: 'bg-blue-400'
  },
  {
    id: 10,
    user: 'Sarah Davis',
    action: 'successfully retained policy for',
    target: 'Marvin McKinney',
    time: 'Yesterday',
    type: 'retention',
    icon: ShieldCheck,
    color: 'bg-emerald-600'
  }
];

// 6. Retention Data
export const retentionData = {
  stats: [
    { label: 'Active Policies', value: '1,204', icon: ShieldCheck, trend: '+3.2%' },
    { label: 'Cancelled', value: '42', icon: AlertCircle, trend: '-1.5%' },
    { label: 'Retained Policies', value: '98%', icon: CheckCircle, trend: '+0.5%' },
    { label: 'Saved Revenue', value: '$12,450', icon: DollarSign, trend: '+12%' },
  ],
  chart: [
    { month: 'Jan', retained: 95, cancelled: 5 },
    { month: 'Feb', retained: 96, cancelled: 4 },
    { month: 'Mar', retained: 94, cancelled: 6 },
    { month: 'Apr', retained: 98, cancelled: 2 },
  ]
};

// 7. Leads Pipeline
export const leadsPipelineData = [
  { value: 486, name: 'New Leads', fill: '#4f46e5' },
  { value: 213, name: 'Contacted', fill: '#6366f1' },
  { value: 75, name: 'Quote Sent', fill: '#818cf8' },
  { value: 32, name: 'Application', fill: '#a5b4fc' },
  { value: 18, name: 'Policy Issued', fill: '#c7d2fe' },
];

export const recentLeads = [
  { id: 1, name: 'Sarah Jenkins', email: 's.jenkins@example.com', type: 'Life Insurance', status: 'Quote Sent', date: '2 mins ago' },
  { id: 2, name: 'Michael Chen', email: 'mchen@techcorp.io', type: 'Auto', status: 'Contacted', date: '15 mins ago' },
  { id: 3, name: 'David Wilson', email: 'david.w@gmail.com', type: 'Home', status: 'New', date: '1 hour ago' },
  { id: 4, name: 'Elena Rodriguez', email: 'elena@estates.com', type: 'Health', status: 'Closed', date: '3 hours ago' },
];
