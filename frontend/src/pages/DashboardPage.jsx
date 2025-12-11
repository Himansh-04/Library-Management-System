import { useEffect, useState } from "react";
import api from "../utils/api";

export default function DashboardPage() {
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchMembers();
    fetchPayments();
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

  const fetchPayments = async () => {
    try {
      const res = await api.get("/payments");
      setPayments(Array.isArray(res.data) ? res.data : res.data.payments || []);
    } catch (err) {
      console.error("Error fetching payments:", err);
      setPayments([]);
    }
  };

  const totalPayments = payments.reduce((acc, p) => acc + Number(p.amount), 0);
  const recentPayments = [...payments]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-10 px-3 sm:px-8 py-6 max-w-6xl mx-auto text-white">

      {/* HEADING */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6">
        Dashboard
      </h1>

      {/* TOP STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {/* CARD 1 */}
        <div className="bg-gray-900/70 p-5 sm:p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm hover:scale-[1.02] transition hidden sm:block">
          <span className="text-gray-400 text-sm">Total Members</span>
          <p className="text-3xl sm:text-4xl font-bold mt-2">{members.length}</p>
        </div>

        {/* For mobile, bigger cards */}
        <div className="bg-gray-900/70 p-5 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm sm:hidden flex justify-between">
          <span className="text-gray-400">Members</span>
          <p className="text-2xl font-bold">{members.length}</p>
        </div>

        {/* CARD 2 */}
        <div className="bg-gray-900/70 p-5 sm:p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm hover:scale-[1.02] transition">
          <span className="text-gray-400 text-sm">Total Payments</span>
          <p className="text-3xl sm:text-4xl font-bold mt-2">₹{totalPayments}</p>
        </div>

        {/* CARD 3 */}
        <div className="bg-gray-900/70 p-5 sm:p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm hover:scale-[1.02] transition">
          <span className="text-gray-400 text-sm">Recent Payment</span>
          <p className="text-3xl sm:text-4xl font-bold mt-2">
            {recentPayments[0] ? `₹${recentPayments[0].amount}` : "N/A"}
          </p>
        </div>
      </div>

      {/* RECENT PAYMENTS SECTION */}
      <div className="p-5 sm:p-6 bg-gray-900/70 rounded-2xl shadow-lg border border-gray-700 space-y-4 backdrop-blur-sm">
        <h2 className="text-2xl font-semibold">Recent Payments</h2>

        {recentPayments.length > 0 ? (
          <div className="overflow-x-auto">

            {/* DESKTOP TABLE */}
            <table className="min-w-full border-collapse hidden sm:table">
              <thead>
                <tr className="bg-gray-800">
                  {["Member", "Amount", "Type", "Date"].map((head) => (
                    <th
                      key={head}
                      className="p-3 border-b border-gray-700 text-left text-gray-300 font-medium"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {recentPayments.map((p) => (
                  <tr
                    key={p._id}
                    className="hover:bg-gray-800 transition border-b border-gray-700"
                  >
                    <td className="p-3">{p.memberId?.name || "N/A"}</td>
                    <td className="p-3 text-green-400 font-semibold">
                      ₹{p.amount}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          p.type === "Admission"
                            ? "bg-blue-600"
                            : "bg-green-600"
                        }`}
                      >
                        {p.type}
                      </span>
                    </td>
                    <td className="p-3">
                      {new Date(p.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* MOBILE CARD VIEW */}
            <div className="sm:hidden flex flex-col gap-4">
              {recentPayments.map((p) => (
                <div
                  key={p._id}
                  className="border border-gray-700 rounded-xl p-4 bg-gray-800 shadow-md space-y-2"
                >
                  <div className="flex justify-between">
                    <span className="font-semibold text-lg">
                      {p.memberId?.name || "N/A"}
                    </span>
                    <span className="font-bold text-green-400">
                      ₹{p.amount}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        p.type === "Admission"
                          ? "bg-blue-600"
                          : "bg-green-600"
                      }`}
                    >
                      {p.type}
                    </span>
                    <span className="text-sm text-gray-300">
                      {new Date(p.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-400 py-6">
            No recent payments found
          </p>
        )}
      </div>
    </div>
  );
}
