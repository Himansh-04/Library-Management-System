import { useState } from "react";
import api from "../api/axios";

function MemberForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    plan: "Monthly",
    feesAmount: "",
    startDate: "",
    expiryDate: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/members/add", form);
      alert("Member added!");
      onAdd();

      setForm({
        name: "",
        phone: "",
        plan: "Monthly",
        feesAmount: "",
        startDate: "",
        expiryDate: "",
      });
    } catch (err) {
      console.log(err);
      alert("Error adding member");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-800 p-4 rounded-lg shadow-md grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"
    >
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
        className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none w-full"
      />

      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        required
        className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none w-full"
      />

      <select
        name="plan"
        value={form.plan}
        onChange={handleChange}
        className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none w-full"
      >
        <option>Monthly</option>
        <option>Quarterly</option>
        <option>Annual</option>
      </select>

      <input
        name="feesAmount"
        type="number"
        placeholder="Fees Amount"
        value={form.feesAmount}
        onChange={handleChange}
        required
        className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none w-full"
      />

      <input
        name="startDate"
        type="date"
        value={form.startDate}
        onChange={handleChange}
        required
        className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none w-full"
      />

      <input
        name="expiryDate"
        type="date"
        value={form.expiryDate}
        onChange={handleChange}
        required
        className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none w-full"
      />

      <button
        type="submit"
        className="col-span-1 sm:col-span-2 bg-blue-600 hover:bg-blue-700 transition p-2 rounded text-white font-semibold"
      >
        Add Member
      </button>
    </form>
  );
}

export default MemberForm;
