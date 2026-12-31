import React from "react";
import { Award, LayoutDashboard, MessageSquare, Users } from "lucide-react";
import { motion } from "framer-motion";

const sections = {
  overview: {
    title: "Overview",
    description: "Community activity and recent inquiries",
    icon: LayoutDashboard,
  },
  members: {
    title: "Members Directory",
    description: "Manage community member records",
    icon: Users,
  },
  contacts: {
    title: "Contact Inquiries",
    description: "Review incoming messages",
    icon: MessageSquare,
  },
  certificates: {
    title: "Certificate Management",
    description: "Create and upload certificates",
    icon: Award,
  },
};

const AdminHeader = ({ activeTab }) => {
  const section = sections[activeTab] || sections.overview;
  const Icon = section.icon;

  return (
    <header className="flex min-h-20 shrink-0 items-center justify-between gap-3 border-b border-slate-800/60 bg-slate-950/60 px-4 py-4 backdrop-blur-xl sm:px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="flex min-w-0 items-center gap-3"
      >
        <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 sm:flex">
          <Icon className="h-5 w-5 text-emerald-400" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-white sm:text-xl">
            {section.title}
          </h1>
          <p className="truncate text-xs text-slate-400">
            {section.description}
          </p>
        </div>
      </motion.div>

  </header>
  );
};

export default AdminHeader;
