import React from "react";
import { Calendar, GraduationCap, Mail, Phone, Trash2, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const MembersData = ({ members, onDelete }) => {
  if (members.length === 0) {
    return (
      <div className="p-16 text-center">
        <div className="mb-4 inline-flex rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
          <Users className="w-16 h-16 text-slate-600" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">No Members Found</h3>
        <p className="text-slate-400">Your community is currently empty. Start adding members!</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="text-xs text-slate-400 uppercase bg-gradient-to-r from-slate-800/60 to-slate-800/40 border-b-2 border-slate-700/50">
          <tr>
            <th className="px-6 py-5 font-bold tracking-wider">Member</th>
            <th className="px-6 py-5 font-bold tracking-wider">Contact Info</th>
            <th className="px-6 py-5 font-bold tracking-wider">Education</th>
            <th className="px-6 py-5 font-bold tracking-wider">Apply Date</th>
            <th className="px-6 py-5 font-bold tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/40">
          {members.map((member, index) => (
            <motion.tr 
              key={member._id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="hover:bg-slate-800/40 transition-all duration-200 group"
            >
              <td className="px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-emerald-500/30 bg-emerald-500/15 font-bold shadow-lg shadow-emerald-500/10">
                    {(member.fullName || "U")[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-base">{member.fullName}</div>
                    <div className="text-xs text-slate-500  max-w-[150px] flex items-center gap-1">
                      {member.interests}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col gap-1">
                  <span className="flex items-center gap-2 text-slate-300">
                    <Mail className="w-3 h-3 text-slate-500" /> {member.email}
                  </span>
                  <span className="flex items-center gap-2 text-slate-400">
                    <Phone className="w-3 h-3 text-slate-500" /> {member.phone}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-col gap-1">
                  <span className="flex items-center gap-2 text-slate-300">
                    <GraduationCap className="w-3 h-3 text-slate-500" /> {member.university}
                  </span>
                  <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded w-fit">
                    Year: {member.year}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="flex items-center gap-2 text-slate-400">
                  <Calendar className="w-3 h-3 text-slate-500" />
                  {new Date(member.createdAt).toLocaleDateString()}
                </span>
              </td>
              <td className="px-6 py-5 text-right">
                <button
                  onClick={() => onDelete(member._id)}
                  aria-label={`Delete ${member.fullName || "member"}`}
                  className="p-2.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 border border-transparent hover:border-red-500/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MembersData;
