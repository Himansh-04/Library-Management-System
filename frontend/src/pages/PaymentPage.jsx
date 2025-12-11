import { useEffect, useState } from "react";
import api from "../utils/api";

export default function PaymentPage() {
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState({
    memberId: "",
    amount: "",
    type: "Admission",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resMembers = await api.get("/members");
        setMembers(Array.isArray(resMembers.data) ? resMembers.data : resMembers.data.members || []);

        const resPayments = await api.get("/payments");
        setPayments(Array.isArray(resPayments.data) ? resPayments.data : resPayments.data.payments || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.memberId || !form.amount) return alert("Please fill all required fields");

    try {
      if (editId) await api.put(`/payments/${editId}`, form);
      else await api.post("/payments", form);

      setForm({ memberId: "", amount: "", type: "Admission" });
      setEditId(null);

      const res = await api.get("/payments");
      setPayments(Array.isArray(res.data) ? res.data : res.data.payments || []);
    } catch (err) {
      console.error(err);
      alert("Failed to save payment");
    }
  };

  const handleEdit = (p) => {
    setForm({ memberId: p.memberId._id || p.memberId, amount: p.amount, type: p.type });
    setEditId(p._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) return;

    try {
      await api.delete(`/payments/${id}`);
      setPayments((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete payment");
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto bg-gray-900 min-h-screen text-gray-100 space-y-8">
      <h1 className="text-2xl font-bold text-center">Payment Management</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid gap-4 grid-cols-1 sm:grid-cols-2 p-4 bg-gray-800 rounded shadow">
        <select
          name="memberId"
          value={form.memberId}
          onChange={handleChange}
          className="border p-2 rounded bg-gray-700 text-gray-100"
          required
        >
          <option value="">Select Member</option>
          {members.map((m) => (
            <option key={m._id} value={m._id}>{m.name} ({m.phone})</option>
          ))}
        </select>

        <input
          type="number"
          name="amount"
          value={form.amount}
          placeholder="Amount"
          onChange={handleChange}
          className="border p-2 rounded bg-gray-700 text-gray-100"
          required
        />

        <select name="type" value={form.type} onChange={handleChange} className="border p-2 rounded bg-gray-700 text-gray-100">
          <option value="Admission">Admission</option>
          <option value="Renewal">Renewal</option>
        </select>

        <div className="flex gap-2 mt-2 sm:mt-0">
          <button type="submit" className="bg-blue-600 p-2 rounded text-white flex-1">{editId ? "Update Payment" : "Add Payment"}</button>
          {editId && <button type="button" className="bg-gray-600 p-2 rounded text-white flex-1" onClick={() => { setForm({ memberId: "", amount: "", type: "Admission" }); setEditId(null); }}>Cancel</button>}
        </div>
      </form>

      {/* Payment Table */}
      <div className="p-4 bg-gray-800 rounded shadow overflow-x-auto">
        <table className="w-full border-collapse border border-gray-700">
          <thead className="bg-gray-700">
            <tr>
              {["Member", "Amount", "Type", "Date", "Actions"].map((h) => (
                <th key={h} className="border p-2 text-left text-gray-200">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p._id} className="hover:bg-gray-700 transition">
                <td className="border p-2">{p.memberId?.name || "N/A"}</td>
                <td className="border p-2">₹{p.amount}</td>
                <td className="border p-2">{p.type}</td>
                <td className="border p-2">{new Date(p.date).toLocaleDateString("en-GB")}</td>
                <td className="border p-2 flex gap-2">
                  <button onClick={() => handleEdit(p)} className="text-yellow-400 hover:text-yellow-600">Edit</button>
                  <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
            {!payments.length && <tr><td colSpan={5} className="text-center text-gray-400 p-3">No payments found</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
