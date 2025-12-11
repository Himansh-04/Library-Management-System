import api from "../api/axios";

function MembersTable({ members, onUpdate }) {
  const deleteMember = async (id) => {
    if (!confirm("Delete this member?")) return;

    try {
      await api.delete(`/members/${id}`);
      onUpdate();
    } catch (err) {
      console.error(err);
      alert("Failed to delete member");
    }
  };

  return (
    <div className="overflow-x-auto mt-4">
      {/* Desktop Table */}
      <table className="hidden sm:table w-full border-collapse border border-gray-700 text-gray-100">
        <thead className="bg-gray-800">
          <tr>
            {["Name", "Phone", "Plan", "Expiry", "Action"].map((h) => (
              <th
                key={h}
                className="p-3 border-b border-gray-700 text-left text-gray-300"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m._id} className="hover:bg-gray-700 transition border-b border-gray-700">
              <td className="p-3">{m.name}</td>
              <td className="p-3">{m.phone}</td>
              <td className="p-3">{m.plan}</td>
              <td className="p-3">{m.expiryDate?.slice(0, 10)}</td>
              <td className="p-3">
                <button
                  onClick={() => deleteMember(m._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Card View */}
      <div className="sm:hidden flex flex-col gap-4">
        {members.map((m) => (
          <div
            key={m._id}
            className="bg-gray-800 rounded-lg p-4 shadow-md space-y-2"
          >
            <div className="flex justify-between">
              <span className="font-semibold">{m.name}</span>
              <span>{m.plan}</span>
            </div>
            <div className="flex justify-between text-gray-300 text-sm">
              <span>{m.phone}</span>
              <span>{m.expiryDate?.slice(0, 10)}</span>
            </div>
            <button
              onClick={() => deleteMember(m._id)}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-1 rounded mt-2"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MembersTable;
