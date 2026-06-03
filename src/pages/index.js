import React from 'react';

const PagePlaceholder = ({ title }) => (
  <div className="p-8">
    <h1 className="text-2xl font-bold text-slate-800 mb-4">{title}</h1>
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <p className="text-slate-500">This is a placeholder for the <span className="font-semibold text-accent">{title}</span> page. Components and data will follow.</p>
    </div>
  </div>
);

export const Dashboard = () => <PagePlaceholder title="Dashboard" />;
export const Leads = () => <PagePlaceholder title="Leads Center" />;
export const Clients = () => <PagePlaceholder title="Clients / Policies" />;
export const Sales = () => <PagePlaceholder title="Sales & Dialer" />;
export const Agents = () => <PagePlaceholder title="Agents" />;
export const Recruiting = () => <PagePlaceholder title="Recruiting" />;
export const Retention = () => <PagePlaceholder title="Retention" />;
export const CarrierManagement = () => <PagePlaceholder title="Carrier Management" />;
export const Compliance = () => <PagePlaceholder title="Compliance" />;
export const HR = () => <PagePlaceholder title="HR Management" />;
export const Finance = () => <PagePlaceholder title="Finance" />;
export const Reports = () => <PagePlaceholder title="Reports" />;
export const Marketing = () => <PagePlaceholder title="Marketing" />;
export const Tasks = () => <PagePlaceholder title="Tasks & Calendar" />;
export const Support = () => <PagePlaceholder title="Tickets & Support" />;
export const Documents = () => <PagePlaceholder title="Documents" />;
export const Settings = () => <PagePlaceholder title="Settings" />;
