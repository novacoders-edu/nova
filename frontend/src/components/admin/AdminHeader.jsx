import React from "react";
import { Bell, Search, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const AdminHeader = ({ activeTab, hasNewContacts }) => (
  <header className="flex min-h-20 shrink-0 items-center justify-between gap-3 border-b border-slate-800/60 bg-slate-950/60 px-4 py-4 backdrop-blur-xl sm:px-6 md:px-8">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="min-w-0"
    >
      <div className="flex items-center gap-3">
        <div className={`hidden sm:flex h-10 w-10 items-center justify-center rounded-xl ${
            activeTab === "members"
            ? "border border-emerald-500/30 bg-emerald-500/10"
            : "border border-emerald-500/30 bg-emerald-500/10"
        }`}>
          {activeTab === "members" ? (
            <TrendingUp className="h-5 w-5 text-emerald-400" />
          ) : activeTab === "certificates" ? (
            <TrendingUp className="h-5 w-5 text-emerald-400" />
          ) : (
            <TrendingUp className="h-5 w-5 text-emerald-400" />
          )}
        </div>
        <div>
          <h1 className="truncate text-base font-bold tracking-tight text-white sm:text-xl">
            {activeTab === "members"
              ? "Members Overview"
              : activeTab === "certificates"
                ? "Certificate Management"
                : "Contact Inquiries"}
          </h1>
          <p className="truncate text-xs text-slate-400 sm:text-xs flex items-center gap-2">
            {activeTab === "members"
              ? "Manage your community members"
              : activeTab === "certificates"
                ? "Create and upload certificates"
                : "Review and handle incoming messages"}
            
          </p>
        </div>
      </div>
    </motion.div>
  </header>
);

export default AdminHeader;
