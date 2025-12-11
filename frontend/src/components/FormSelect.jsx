export default function FormSelect({ label, name, value, onChange, options, required=true }) {
  return (
    <div className="flex flex-col">
      {label && <label className="mb-1 text-gray-300 font-medium">{label}</label>}
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="p-2 rounded bg-gray-700 text-white focus:outline-none w-full"
      >
        {options.map((opt) => (
          <option key={opt.value || opt} value={opt.value || opt}>
            {opt.label || opt}
          </option>
        ))}
      </select>
    </div>
  );
}
