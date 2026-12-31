import React from "react";
import { Globe, Mail, MessageSquare, Phone, Trash2, Clock } from "lucide-react";
import { motion } from "framer-motion";

const ContactsData = ({ contacts, onDelete }) => {
  if (contacts.length === 0) {
    return (
      <div className="col-span-full p-16 text-center">
        <div className="mb-4 inline-flex ">
          <MessageSquare className="w-16 h-16 text-slate-600" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">No Contact Messages</h3>
        <p className="text-slate-400">Inbox is empty. Messages will appear here.</p>
      </div>
    );
  }

  return (
    <>
      {contacts.map((contact, index) => (
        <motion.div
          key={contact._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-gradient-to-br from-slate-800/50 to-slate-800/30 border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 hover:border-slate-600/50 transition-all duration-300 group relative shadow-lg hover:shadow-xl"
        >
          <div className="flex justify-between items-start mb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-emerald-500/30 bg-emerald-500/15 text-xl font-bold text-emerald-300 shadow-lg shadow-emerald-500/10">
                {(contact.name || "U")[0].toUpperCase()}
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">{contact.name}</h4>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(contact.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
      
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Mail className="w-4 h-4 text-slate-500" />{" "}
              {contact.email || "No email provided"}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Phone className="w-4 h-4 text-slate-500" /> {contact.phone}
            </div>
            {contact.businessName && (
              <p className="text-sm text-slate-300">
                <span className="text-slate-500">Business:</span>{" "}
                {contact.businessName}
              </p>
            )}
            {contact.serviceRequired && (
              <p className="text-sm text-slate-300">
                <span className="text-slate-500">Service:</span>{" "}
                {contact.serviceRequired}
              </p>
            )}
            {contact.url && (
              <div className="flex items-center gap-2 text-sm text-emerald-400">
                <Globe className="w-4 h-4 text-slate-500" />
                <a href={contact.url} target="_blank" rel="noreferrer" className="hover:underline">
                  {contact.url}
                </a>
              </div>
            )}
          </div>

          <div className="bg-slate-900/60 rounded-xl p-5 text-sm text-slate-300 border border-slate-700/40 leading-relaxed">
            {contact.message}
          </div>

          <button
            onClick={() => onDelete(contact._id)}
            aria-label={`Delete message from ${contact.name || "contact"}`}
            className="absolute top-6 right-6 p-2.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 border border-transparent hover:border-red-500/20"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </motion.div>
      ))}
    </>
  );
};

export default ContactsData;
