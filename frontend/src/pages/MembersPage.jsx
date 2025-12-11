import { useEffect, useState } from "react";
import api from "../utils/api";

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    plan: "Monthly",
    startDate: "",
    expiryDate: "",
    feesAmount: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await api.get("/members");
        setMembers(Array.isArray(res.data) ? res.data : res.data.members || []);
      } catch (err) {
        console.error("Error fetching members:", err);
      }
    };
    fetchMembers();
  }, []);

  const calculateExpiryDate = (date, plan) => {
    if (!date) return "";
    const d = new Date(date);
    if (plan === "Monthly") d.setMonth(d.getMonth() + 1);
    if (plan === "Quarterly") d.setMonth(d.getMonth() + 3);
    if (plan === "Annual") d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().split("T")[0];
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...formData, [name]: value };

    if (name === "plan" || name === "startDate") {
      updatedData.expiryDate = calculateExpiryDate(
        name === "startDate" ? value : formData.startDate,
        name === "plan" ? value : formData.plan
      );
    }

    setFormData(updatedData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.startDate) {
      alert("Please fill all required fields");
      return;
    }

    try {
      if (editingId) await api.put(`/members/${editingId}`, formData);
      else await api.post("/members", formData);

      setFormData({
        name: "",
        phone: "",
        plan: "Monthly",
        startDate: "",
        expiryDate: "",
        feesAmount: "",
      });
      setEditingId(null);

      const res = await api.get("/members");
      setMembers(Array.isArray(res.data) ? res.data : res.data.members || []);
    } catch (err) {
      console.error("Error saving member:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    try {
      await api.delete(`/members/${id}`);
      setMembers((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      console.error("Error deleting member:", err);
    }
  };

  const handleEdit = (member) => {
    setFormData(member);
    setEditingId(member._id);
  };

  // Filter expired members
  const expiredMembers = members.filter((m) => new Date(m.expiryDate) < new Date());

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto text-white space-y-6">
      <h1 className="text-3xl font-bold text-center">Member Management</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-800 p-6 rounded-xl"
      >
        <input
          type="text"
          name="name"
          placeholder="Member Name"
          value={formData.name}
          onChange={handleChange}
          className="p-2 rounded bg-gray-700 text-white focus:outline-none"
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="p-2 rounded bg-gray-700 text-white focus:outline-none"
        />
        <select
          name="plan"
          value={formData.plan}
          onChange={handleChange}
          className="p-2 rounded bg-gray-700 text-white focus:outline-none"
        >
          <option value="Monthly">Monthly</option>
          <option value="Quarterly">Quarterly</option>
          <option value="Annual">Annual</option>
        </select>
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          className="p-2 rounded bg-gray-700 text-white focus:outline-none"
        />
        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          readOnly
          className="p-2 rounded bg-gray-700 text-white cursor-not-allowed"
        />
        <input
          type="number"
          name="feesAmount"
          placeholder="Fees Amount"
          value={formData.feesAmount}
          onChange={handleChange}
          className="p-2 rounded bg-gray-700 text-white focus:outline-none"
        />
        <button
          type="submit"
          className="sm:col-span-3 bg-blue-600 p-3 rounded hover:bg-blue-500 transition"
        >
          {editingId ? "Update Member" : "Add Member"}
        </button>
      </form>

      {/* All Members Table */}
      <h2 className="text-2xl font-bold mt-6">All Members</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-700 min-w-[600px]">
          <thead className="bg-gray-700">
            <tr>
              {["Name", "Phone", "Plan", "Start", "Expiry", "Fees", "Status", "Actions"].map(
                (h) => (
                  <th key={h} className="p-3 border-b border-gray-600 text-left text-gray-200">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {members.map((m) => {
              const today = new Date();
              const expiry = new Date(m.expiryDate);
              const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

              return (
                <tr key={m._id} className="hover:bg-gray-600 transition">
                  <td className="p-3">{m.name}</td>
                  <td className="p-3">{m.phone}</td>
                  <td className="p-3">{m.plan}</td>
                  <td className="p-3">{m.startDate?.split("T")[0]}</td>
                  <td className="p-3">{m.expiryDate?.split("T")[0]}</td>
                  <td className="p-3">₹{m.feesAmount}</td>
                  <td className={`p-3 font-bold ${diffDays < 0 ? "text-red-500" : "text-green-400"}`}>
                    {diffDays < 0 ? "Expired" : "Active"}
                  </td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => handleEdit(m)}
                      className="bg-blue-500 px-2 py-1 rounded hover:bg-blue-400 text-white"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(m._id)}
                      className="bg-red-500 px-2 py-1 rounded hover:bg-red-400 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Expired Members Table */}
      <h2 className="text-2xl font-bold mt-8 text-red-400">Expired Members</h2>
      {expiredMembers.length ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-700 min-w-[600px]">
            <thead className="bg-gray-700">
              <tr>
                {["Name", "Phone", "Plan", "Start", "Expiry", "Fees"].map((h) => (
                  <th key={h} className="p-3 border-b border-gray-600 text-left text-gray-200">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {expiredMembers.map((m) => (
                <tr key={m._id} className="hover:bg-gray-600 transition">
                  <td className="p-3">{m.name}</td>
                  <td className="p-3">{m.phone}</td>
                  <td className="p-3">{m.plan}</td>
                  <td className="p-3">{m.startDate?.split("T")[0]}</td>
                  <td className="p-3">{m.expiryDate?.split("T")[0]}</td>
                  <td className="p-3">₹{m.feesAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-400 mt-2">No expired members.</p>
      )}
    </div>
  );
}
