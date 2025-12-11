export default function StatusBadge({ status }) {
  const color = status === "Active" ? "bg-green-500" : status === "Expiring" ? "bg-yellow-500" : "bg-red-500";
  return (
    <span className={`${color} text-white px-2 py-1 rounded font-semibold text-sm`}>
      {status}
    </span>
  );
}
