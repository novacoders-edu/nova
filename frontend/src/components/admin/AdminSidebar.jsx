import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, LayoutDashboard, LogOut, Settings } from "lucide-react";
import LogoutButton from "../LogoutButton";

const AdminSidebar = ({ tabs, activeTab, onTabChange, user }) => (
  <motion.aside
    initial={{ x: -300, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    className="w-full shrink-0 border-r border-slate-800/60 bg-slate-950/80 backdrop-blur-xl md:w-80 z-20 flex flex-col"
  >
    <div className="p-6">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-10 flex items-center gap-3 "
      >
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 shadow-lg shadow-emerald-500/20 ring-2 ring-white/10">
          <LayoutDashboard className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold  ">Admin Dashboard</h2>
        </div>
      </motion.div>

      <div className="mb-4">
    
        <nav className="space-y-2">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 group ${
                  isActive 
                    ? "border border-emerald-500/25 bg-emerald-500/10 shadow-lg shadow-slate-950/50" 
                    : "hover:bg-slate-800/40 border border-transparent hover:border-slate-700/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${isActive ? tab.bg : "bg-slate-800/50"} transition-all duration-300 ${!isActive && "group-hover:scale-110"}`}>
                    <Icon className={`w-5 h-5 ${isActive ? tab.color : "text-slate-400 group-hover:text-slate-300"}`} />
                  </div>
                  <span className={`font-medium text-sm ${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-300"}`}>
                    {tab.label}
                  </span>
                </div>
                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </nav>
      </div>
    </div>

    <div className="mt-auto p-6 border-t border-slate-800/60 bg-slate-900/30">
      <div className="group flex items-center gap-3 rounded-xl border border-slate-700/40 bg-slate-900/70 p-4 transition-all duration-300 hover:border-slate-600/50">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 font-bold text-emerald-300 ring-2 ring-slate-700 transition-all group-hover:ring-slate-600">
          {(user?.fullName || user?.userName || "A")[0].toUpperCase()}
        </div>
        <div className="overflow-hidden flex-1">
          <p className="font-semibold text-white truncate text-sm">{user?.fullName || user?.userName}</p>
          <p className="text-xs text-slate-400 truncate">Administrator</p>
        </div>
       <LogoutButton/>
      </div>
    </div>
  </motion.aside>
);

export default AdminSidebar;
