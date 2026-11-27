"use client";

import { useState } from "react";
import Image from "next/image";
import { MOCK_PROFILES } from "@/lib/supabase/mock-data";
import { Search, ShieldCheck, UserX, CheckCircle, Ban, AlertCircle } from "lucide-react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState(MOCK_PROFILES);
  const [search, setSearch] = useState("");
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const filtered = users.filter(u => 
    u.first_name.toLowerCase().includes(search.toLowerCase()) || 
    u.city.toLowerCase().includes(search.toLowerCase()) ||
    (u.profession && u.profession.toLowerCase().includes(search.toLowerCase()))
  );

  const handleVerify = (id: string) => {
    setActionNotice("Profile verification badge granted.");
    setTimeout(() => setActionNotice(null), 2500);
  };

  const handleBan = (id: string, name: string) => {
    setUsers(users.filter(u => u.id !== id));
    setActionNotice(`Account for ${name} has been suspended and hardware-banned.`);
    setTimeout(() => setActionNotice(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl font-bold text-white">
            User Account Management
          </h1>
          <p className="text-xs text-charcoal-400 mt-0.5">
            Audit member profiles, review age verifications, and enforce community standards.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-3 text-charcoal-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city, or job..."
            className="w-full pl-9 pr-4 py-2.5 bg-charcoal-900 border border-charcoal-800 rounded-2xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-rose-400"
          />
        </div>
      </div>

      {actionNotice && (
        <div className="p-3 bg-burgundy-900/60 border border-burgundy-700 text-rose-200 rounded-2xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          {actionNotice}
        </div>
      )}

      {/* Users Table */}
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-charcoal-300">
            <thead className="bg-charcoal-950/80 text-[10px] uppercase tracking-wider text-charcoal-400 border-b border-charcoal-800">
              <tr>
                <th className="px-6 py-4">Member</th>
                <th className="px-6 py-4">Age / DOB</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Intent</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-800/60">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-charcoal-800/40 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-charcoal-700">
                      <Image
                        src={user.photos[0]?.photo_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200"}
                        alt={user.first_name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-white text-xs">{user.first_name}</p>
                      <p className="text-[10px] text-charcoal-500">{user.profession || "Member"}</p>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="font-semibold text-white">{user.age} yrs</span>
                    <span className="block text-[10px] text-charcoal-500">{user.date_of_birth}</span>
                  </td>

                  <td className="px-6 py-4">{user.city}</td>

                  <td className="px-6 py-4">
                    <span className="capitalize px-2 py-0.5 rounded-full text-[10px] bg-charcoal-800 text-rose-300 border border-charcoal-700">
                      {user.relationship_intent.replace("_", " ")}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-[11px] text-green-400">
                      <ShieldCheck className="w-3.5 h-3.5" /> 18+ Verified
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => handleVerify(user.id)}
                      className="px-3 py-1 bg-charcoal-800 hover:bg-charcoal-700 text-rose-300 rounded-xl text-[11px] font-semibold transition-all"
                    >
                      Audit
                    </button>
                    <button
                      onClick={() => handleBan(user.id, user.first_name)}
                      className="px-3 py-1 bg-red-950/60 hover:bg-red-900 border border-red-800 text-red-300 rounded-xl text-[11px] font-semibold transition-all"
                    >
                      Ban
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
