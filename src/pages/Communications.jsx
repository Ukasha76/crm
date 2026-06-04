import React, { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  ChevronDown,
  Mail,
  MessageSquare,
  Phone,
  FileText,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Bell,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link2,
  Paperclip,
  Smile,
  Send as SendIcon,
  Save,
} from "lucide-react";
import SectionHeader from "../components/common/SectionHeader";
import {
  communicationStats,
  conversationsData,
  emailTemplates,
  upcomingFollowUps,
} from "../data/communicationsData";
import { cn } from "../utils/cn";

const Communications = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const filters = ["All", "Emails", "Texts", "Calls", "Letters", "Notes"];

  // Filter conversations
  const filteredConversations = conversationsData.filter((conv) => {
    const matchesSearch =
      conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      selectedFilter === "All" || conv.type === selectedFilter.slice(0, -1);
    return matchesSearch && matchesFilter;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentConversations = filteredConversations.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );
  const totalPages = Math.ceil(filteredConversations.length / itemsPerPage);

  const getTypeIcon = (type) => {
    switch (type) {
      case "Email":
        return Mail;
      case "Text":
        return MessageSquare;
      case "Call":
        return Phone;
      case "Note":
        return FileText;
      default:
        return Mail;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "Email":
        return "bg-purple-50 text-purple-600 border-purple-100";
      case "Text":
        return "bg-green-50 text-green-600 border-green-100";
      case "Call":
        return "bg-red-50 text-red-600 border-red-100";
      case "Note":
        return "bg-orange-50 text-orange-600 border-orange-100";
      default:
        return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  const statIcons = {
    Mail: Mail,
    MessageSquare: MessageSquare,
    Phone: Phone,
    Notepad: FileText,
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <SectionHeader
        title="Communications"
        subtitle="Manage all client conversations and touchpoints in one place."
        action={
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-all text-sm font-medium shadow-sm">
              <Filter size={18} />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all text-sm font-medium shadow-sm shadow-accent/20">
              <Plus size={18} />
              New Communication
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="space-y-6 lg:col-span-1">
          {/* Communication Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
            {communicationStats.map((stat, idx) => {
              const Icon = statIcons[stat.icon];
              return (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={cn("p-2.5 rounded-lg", stat.bg, stat.color)}
                    >
                      <Icon size={18} />
                    </div>
                    <div
                      className={cn(
                        "text-xs font-bold flex items-center gap-1",
                        stat.trendType === "up"
                          ? "text-emerald-600"
                          : "text-rose-600",
                      )}
                    >
                      {stat.trendType === "up" ? (
                        <TrendingUp size={14} />
                      ) : (
                        <TrendingDown size={14} />
                      )}
                      {stat.trend}
                    </div>
                  </div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    {stat.title}
                  </p>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Conversations List Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {/* Filter Toolbar */}
            <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="p-4 md:p-6 border-b border-slate-100 flex items-center gap-2 overflow-x-auto">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => {
                    setSelectedFilter(filter);
                    setCurrentPage(1);
                  }}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap",
                    selectedFilter === filter
                      ? "bg-accent text-white shadow-sm shadow-accent/20"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-accent/50",
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Conversations List */}
            <div className="divide-y divide-slate-100">
              {currentConversations.map((conversation) => {
                const TypeIcon = getTypeIcon(conversation.type);
                return (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={cn(
                      "p-4 md:p-6 hover:bg-slate-50/50 transition-all cursor-pointer border-l-4 border-transparent hover:border-accent",
                      selectedConversation?.id === conversation.id &&
                        "bg-accent/5 border-accent",
                    )}
                  >
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div
                        className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0",
                          conversation.avatarBg,
                        )}
                      >
                        {conversation.avatar}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-semibold text-slate-900 truncate">
                            {conversation.name}
                          </h4>
                          <span className="text-xs text-slate-500 flex-shrink-0">
                            {conversation.timestamp}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border",
                              getTypeColor(conversation.type),
                            )}
                          >
                            <TypeIcon size={12} />
                            {conversation.type}
                          </span>
                          {conversation.unread && (
                            <div className="w-2 h-2 bg-accent rounded-full" />
                          )}
                        </div>
                        <p className="text-sm text-slate-600 truncate">
                          {conversation.subject}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-1">
                          {conversation.preview}
                        </p>
                      </div>

                      {/* More Options */}
                      <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors flex-shrink-0">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}

              {currentConversations.length === 0 && (
                <div className="px-6 py-20 text-center">
                  <p className="text-lg font-medium text-slate-400 mb-2">
                    No conversations found
                  </p>
                  <p className="text-sm text-slate-400">
                    Try adjusting your search or filters.
                  </p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="p-4 md:p-6 bg-slate-50/30 border-t border-slate-100 flex items-center justify-between">
                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-slate-800">
                    {indexOfFirstItem + 1}
                  </span>{" "}
                  to{" "}
                  <span className="font-semibold text-slate-800">
                    {Math.min(indexOfLastItem, filteredConversations.length)}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-800">
                    {filteredConversations.length}
                  </span>{" "}
                  conversations
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                    className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-500 disabled:opacity-50 transition-all"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={cn(
                            "w-9 h-9 rounded-lg text-sm font-bold transition-all",
                            currentPage === page
                              ? "bg-accent text-white shadow-sm shadow-accent/20"
                              : "hover:bg-white border border-transparent hover:border-slate-200 text-slate-600",
                          )}
                        >
                          {page}
                        </button>
                      ),
                    )}
                  </div>
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-500 disabled:opacity-50 transition-all"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chat Interface - Show when conversation is selected */}
        {selectedConversation && (
          <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[600px]">
            {/* Chat Header */}
            <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/30 flex items-start justify-between">
              <div>
                <h3 className="font-bold text-slate-900 mb-1">
                  Re: {selectedConversation.subject}
                </h3>
                <p className="text-xs text-slate-500 mb-2">
                  <span className="font-medium">
                    {selectedConversation.name}
                  </span>{" "}
                  • {selectedConversation.email}
                </p>
                <p className="text-xs text-slate-400">
                  From: {selectedConversation.name} • To: Maria Garcia •{" "}
                  {selectedConversation.date}
                </p>
              </div>
              <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 custom-scrollbar">
              {/* First Message */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-900">
                  {selectedConversation.name}
                </p>
                <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-700 leading-relaxed">
                  <p>
                    Thank you for the reminder. Please send over the updated
                    policy options so I can review them.
                  </p>
                  <p className="mt-3 font-medium">Best,</p>
                  <p>{selectedConversation.name}</p>
                </div>
                <p className="text-xs text-slate-400">Today at 10:24 AM</p>
              </div>

              {/* Second Message */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-900">
                  Maria Garcia
                </p>
                <div className="bg-accent/10 p-4 rounded-lg text-sm text-slate-700 leading-relaxed border border-accent/20">
                  <p>Hi {selectedConversation.name},</p>
                  <p className="mt-2">
                    Thank you for the reminder. Please send over the updated
                    policy options so I can review them.
                  </p>
                  <p className="mt-2">
                    Also, could you confirm if there are any changes to my
                    current coverage or premiums?
                  </p>
                </div>
                <p className="text-xs text-slate-400">Today at 2:30 PM</p>
              </div>

              {/* Show Original Message */}
              <button className="w-full text-accent text-xs font-medium hover:text-accent/80 py-2">
                Show Original Message
              </button>
            </div>

            {/* Reply/Internal Note Toggle */}
            <div className="px-4 md:px-6 py-3 border-t border-slate-100 flex items-center gap-3 bg-slate-50/30">
              <button className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors">
                Reply
              </button>
              <button className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors">
                Internal Note
              </button>
            </div>

            {/* Compose Area */}
            <div className="p-4 md:p-6 border-t border-slate-100 space-y-3">
              {/* Formatting Toolbar */}
              <div className="flex items-center gap-1 p-2 bg-slate-50/50 rounded-lg">
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Bold"
                >
                  <Bold size={16} className="text-slate-600" />
                </button>
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Italic"
                >
                  <Italic size={16} className="text-slate-600" />
                </button>
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Underline"
                >
                  <Underline size={16} className="text-slate-600" />
                </button>
                <div className="w-px h-4 bg-slate-200 mx-1" />
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Bullet list"
                >
                  <List size={16} className="text-slate-600" />
                </button>
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Numbered list"
                >
                  <ListOrdered size={16} className="text-slate-600" />
                </button>
                <div className="w-px h-4 bg-slate-200 mx-1" />
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Link"
                >
                  <Link2 size={16} className="text-slate-600" />
                </button>
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Emoji"
                >
                  <Smile size={16} className="text-slate-600" />
                </button>
                <button
                  className="p-1.5 hover:bg-white rounded transition-colors"
                  title="Attachment"
                >
                  <Paperclip size={16} className="text-slate-600" />
                </button>
              </div>

              {/* Text Input */}
              <textarea
                placeholder="Type your reply..."
                className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                rows={3}
              />

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg transition-all text-sm font-medium shadow-sm shadow-accent/20">
                  <SendIcon size={16} />
                  Send
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg transition-all text-sm font-medium">
                  <Save size={16} />
                  Save Draft
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Right Sidebar */}
        
          <div className="space-y-6">
            {/* Communication Summary */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">
                  Communication Summary
                </h3>
                <button className="text-xs font-medium text-accent hover:text-accent/80 transition-colors px-3 py-1 rounded-lg hover:bg-accent/5">
                  This Month
                  <ChevronDown className="inline ml-1" size={14} />
                </button>
              </div>
              <div className="space-y-4">
                {communicationStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "p-1.5 rounded text-xs",
                          stat.bg,
                          stat.color,
                        )}
                      >
                        {React.createElement(statIcons[stat.icon], {
                          size: 14,
                        })}
                      </div>
                      <p className="text-sm text-slate-600">{stat.title}</p>
                    </div>
                    <p className="font-bold text-slate-900">{stat.value}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 flex items-center justify-between px-4 py-2 text-accent hover:bg-accent/5 font-medium text-sm rounded-lg transition-colors group">
                <span>View Communication Reports</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>

            {/* Email Templates */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">Email Templates</h3>
                <a
                  href="#"
                  className="text-xs font-medium text-accent hover:text-accent/80"
                >
                  View All
                </a>
              </div>
              <div className="space-y-2">
                {emailTemplates.map((template) => (
                  <button
                    key={template.id}
                    className="w-full text-left p-3 bg-slate-50/50 hover:bg-accent/5 rounded-xl transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 text-accent bg-accent/10 rounded mt-0.5 group-hover:bg-accent/20 transition-colors">
                        <Mail size={14} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 group-hover:text-accent transition-colors">
                          {template.name}
                        </p>
                        <p className="text-[11px] text-slate-500 line-clamp-1">
                          {template.description}
                        </p>
                      </div>
                      <ArrowRight
                        size={14}
                        className="text-slate-300 group-hover:text-accent flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-all"
                      />
                    </div>
                  </button>
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 text-accent hover:bg-accent/5 font-medium text-sm rounded-lg transition-colors">
                + Create New Template
              </button>
            </div>

            {/* Upcoming Follow Ups */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900">
                  Upcoming Follow Ups
                </h3>
                <a
                  href="#"
                  className="text-xs font-medium text-accent hover:text-accent/80"
                >
                  View All
                </a>
              </div>
              <div className="space-y-3">
                {upcomingFollowUps.map((followUp) => (
                  <div
                    key={followUp.id}
                    className="p-3 bg-slate-50/50 rounded-xl border border-slate-100 hover:border-accent/20 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-sm font-semibold text-slate-900">
                        {followUp.name}
                      </p>
                      <span
                        className={cn(
                          "text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap",
                          followUp.priority === "High"
                            ? "bg-red-50 text-red-600"
                            : "bg-amber-50 text-amber-600",
                        )}
                      >
                        {followUp.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mb-1">
                      {followUp.type}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Bell size={12} />
                      {followUp.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Communications;
