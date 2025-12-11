import { useEffect, useState } from "react";
import api from "../utils/api";

export default function MembersListPage() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await api.get("/members");
      setMembers(Array.isArray(res.data) ? res.data : res.data.members || []);
    } catch (err) {
      console.error("Error fetching members:", err);
      setMembers([]);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB"); // DD/MM/YYYY
  };

  const getRowColor = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "bg-red-600 text-white";          // expired
    if (diffDays <= 3) return "bg-orange-500 text-white";       // 1–3 days left
    return "bg-gray-800 hover:bg-gray-700";                     // normal
  };

  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto bg-gray-900 min-h-screen text-gray-100 space-y-8">
      <h1 className="text-3xl font-bold text-center mb-6">
        Members / Students List
      </h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-700 bg-gray-800 text-gray-100 p-3 rounded-lg w-full 
        focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      {/* Members Table */}
      {filteredMembers.length > 0 ? (
        <div className="overflow-x-auto rounded-lg mt-4 border border-gray-700">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-700 text-gray-200">
                {[
                  "Name",
                  "Phone",
                  "Membership",
                  "Plan",
                  "Fees",
                  "Start Date",
                  "Expiry Date",
                  "Days Left",
                ].map((head) => (
                  <th key={head} className="p-3 text-left border-b border-gray-600">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredMembers.map((m) => {
                const today = new Date();
                const expiry = new Date(m.expiryDate);
                const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

                return (
                  <tr
                    key={m._id}
                    className={`${getRowColor(
                      m.expiryDate
                    )} transition text-sm sm:text-base`}
                  >
                    <td className="p-3 border-b border-gray-700">{m.name}</td>
                    <td className="p-3 border-b border-gray-700">{m.phone}</td>
                    <td className="p-3 border-b border-gray-700">{m.membershipType}</td>
                    <td className="p-3 border-b border-gray-700">{m.plan}</td>
                    <td className="p-3 border-b border-gray-700">₹{m.feesAmount}</td>
                    <td className="p-3 border-b border-gray-700">{formatDate(m.startDate)}</td>
                    <td className="p-3 border-b border-gray-700">{formatDate(m.expiryDate)}</td>
                    <td className="p-3 border-b border-gray-700">
                      {diffDays < 0 ? "Expired" : `${diffDays} day(s)`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center p-6 text-gray-400">No members found</div>
      )}
    </div>
  );
}
