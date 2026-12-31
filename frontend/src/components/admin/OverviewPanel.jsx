import React from "react";
import {
  ArrowUpRight,
  CalendarDays,
  MessageSquare,
  Users,
} from "lucide-react";

const formatDate = (value) => {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
};

const OverviewPanel = ({ members, contacts, onTabChange }) => {
  const recentMembers = [...members]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);
  const recentContacts = [...contacts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const stats = [
    { label: "Community members", value: members.length, icon: Users, tone: "emerald" },
    { label: "Contact inquiries", value: contacts.length, icon: MessageSquare, tone: "sky" },
  ];

  return (
    <div className="space-y-8 pb-8">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Workspace overview
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
            Your community, at a glance
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Track community activity and recent conversations.
          </p>
        </div>
        <p className="inline-flex items-center gap-2 text-sm text-slate-400">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          {formatDate(new Date())}
        </p>
      </section>

      <section aria-label="Dashboard totals" className="grid gap-3 sm:grid-cols-2">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <article
            key={label}
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-400">{label}</span>
              <span className={`rounded-md p-2 ${
                tone === "emerald"
                  ? "bg-emerald-400/10 text-emerald-300"
                  : tone === "sky"
                    ? "bg-sky-400/10 text-sky-300"
                    : "bg-amber-400/10 text-amber-300"
              }`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-4 text-3xl font-semibold tabular-nums text-white">
              {value.toLocaleString()}
            </p>
          </article>
        ))}
      </section>

      <div className="grid gap-8 xl:grid-cols-2">
        <section className="min-w-0 border-t border-slate-800 pt-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-white">Recent inquiries</h3>
              <p className="mt-1 text-xs text-slate-500">Latest messages sent to your team</p>
            </div>
            <button
              type="button"
              onClick={() => onTabChange("contacts")}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-emerald-300 hover:text-emerald-200"
            >
              View inbox <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {recentContacts.length === 0 ? (
            <p className="py-6 text-sm text-slate-500">No inquiries yet.</p>
          ) : (
            <ul className="divide-y divide-slate-800">
              {recentContacts.map((contact) => (
                <li key={contact._id} className="flex min-w-0 items-start justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-200">
                      {contact.name || "Unnamed contact"}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">{contact.message || contact.email}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="mt-1 text-xs text-slate-500">{formatDate(contact.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="min-w-0 border-t border-slate-800 pt-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-white">Recently joined</h3>
              <p className="mt-1 text-xs text-slate-500">Newest community members</p>
            </div>
            <button
              type="button"
              onClick={() => onTabChange("members")}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-emerald-300 hover:text-emerald-200"
            >
              View members <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {recentMembers.length === 0 ? (
            <p className="py-6 text-sm text-slate-500">No members yet.</p>
          ) : (
            <ul className="divide-y divide-slate-800">
              {recentMembers.map((member) => (
                <li key={member._id} className="flex min-w-0 items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-200">
                      {member.fullName || "Unnamed member"}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {member.university || member.email}
                    </p>
                  </div>
                  <p className="shrink-0 text-xs text-slate-500">{formatDate(member.createdAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default OverviewPanel;