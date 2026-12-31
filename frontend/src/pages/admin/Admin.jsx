import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Users,
  MessageSquare,
  Award,
  Loader2,
  LayoutDashboard,
} from "lucide-react";
import { memberAPI, contactAPI } from "../../api/api";
import { notify } from "../../components/ui/Toastify";
import MembersData from "../../components/admin/MembersData";
import ContactsData from "../../components/admin/ContactsData";
import DeleteModal from "../../components/admin/DeleteModal";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";
import AccessDenied from "../../components/admin/AccessDenied";
import CertificateManager from "../../components/admin/CertificateManager";
import OverviewPanel from "../../components/admin/OverviewPanel";

const Admin = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState("overview");
  const [members, setMembers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    id: null,
    type: null,
  });

  const isAdmin =
    user?.role === "admin" || user?.email?.includes("admin") || user?.isAdmin;

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const [membersResult, contactsResult] = await Promise.all([
          memberAPI.getAll(),
          contactAPI.getAll(),
        ]);

        if (membersResult.success) {
          setMembers(membersResult.data.data?.members || []);
        } else {
          notify.error(membersResult.error?.message || "Failed to fetch members");
        }

        if (contactsResult.success) {
          setContacts(contactsResult.data.data || []);
        } else {
          notify.error(contactsResult.error?.message || "Failed to fetch contacts");
        }
      } catch (err) {
        notify.error("Network error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, isAdmin]);

  const confirmDelete = (id, type) => {
    setDeleteModal({ isOpen: true, id, type });
  };

  const handleDelete = async () => {
    const { id, type } = deleteModal;
    setActionLoading(id);

    try {
      if (type === "member") {
        const result = await memberAPI.delete(id);
        if (result.success) {
          setMembers((currentMembers) => currentMembers.filter((member) => member._id !== id));
          notify.success("Member deleted successfully");
        } else {
          notify.error(result.error?.message || "Failed to delete member");
        }
      } else {
        const result = await contactAPI.delete(id);
        if (result.success) {
          setContacts((currentContacts) => currentContacts.filter((contact) => contact._id !== id));
          notify.success("Contact message deleted successfully");
        } else {
          notify.error(result.error?.message || "Failed to delete contact");
        }
      }
    } catch (err) {
      notify.error("Network error occurred");
    } finally {
      setActionLoading(null);
      setDeleteModal({ isOpen: false, id: null, type: null });
    }
  };

  if (!isAuthenticated) return <Navigate to="/admin-signin" replace />;

  if (!isAdmin) return <AccessDenied />;

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      icon: LayoutDashboard,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      id: "members",
      label: "Members Directory",
      icon: Users,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      id: "contacts",
      label: "Contact Inquiries",
      icon: MessageSquare,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      id: "certificates",
      label: "Certificates",
      icon: Award,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="relative mt-16 flex min-h-screen flex-col overflow-hidden text-slate-200 sm:mt-20 md:flex-row">

      <AdminSidebar
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        user={user}
      />

      {/* Main Content */}
      <main className="z-10 flex min-h-0 flex-1 flex-col overflow-hidden md:h-screen">
        <AdminHeader activeTab={activeTab} />

        {/* Content Area */}
        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto p-3 sm:p-4 md:p-8">
      

          {/* Main List */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === "overview" ? (
              <OverviewPanel
                members={members}
                contacts={contacts}
                onTabChange={setActiveTab}
              />
            ) : activeTab === "certificates" ? (
              <div className="p-4 md:p-6">
                <CertificateManager />
              </div>
            ) : loading ? (
              <div className="h-96 flex flex-col items-center justify-center">
                <div className="relative">
                  <Loader2 className="w-12 h-12 animate-spin text-blue-500 mb-4" />
                  <div className="absolute inset-0 w-12 h-12 animate-ping text-blue-500/30">
                    <Loader2 className="w-12 h-12" />
                  </div>
                </div>
                <p className="text-slate-400 font-semibold text-lg">Loading data...</p>
                <p className="text-slate-500 text-sm mt-1">Please wait a moment</p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {activeTab === "members" && (
                  <motion.div
                    key="members"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <MembersData
                      members={members}
                      onDelete={(id) => confirmDelete(id, "member")}
                    />
                  </motion.div>
                )}

                {activeTab === "contacts" && (
                  <motion.div
                    key="contacts"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 grid grid-cols-1 xl:grid-cols-2 gap-6"
                  >
                    <ContactsData
                      contacts={contacts}
                      onDelete={(id) => confirmDelete(id, "contact")}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </motion.div>
        </div>
      </main>

      <DeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, id: null, type: null })}
        onConfirm={handleDelete}
        loading={actionLoading !== null}
        title={`Delete ${deleteModal.type === "member" ? "Member" : "Contact Message"}`}
        message={`Are you sure you want to permanently delete this ${deleteModal.type}? This action cannot be undone.`}
      />

      {/* Global styling for custom scrollbar within this component scope */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { 
          background: linear-gradient(180deg, rgba(51, 65, 85, 0.6), rgba(51, 65, 85, 0.4)); 
          border-radius: 10px; 
          border: 2px solid transparent;
          background-clip: padding-box;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { 
          background: linear-gradient(180deg, rgba(71, 85, 105, 0.9), rgba(71, 85, 105, 0.7)); 
          background-clip: padding-box;
        }
      `}</style>
    </div>
  );
};

export default Admin;
