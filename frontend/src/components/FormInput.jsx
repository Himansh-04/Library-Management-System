export default function FormInput({ label, type="text", name, value, onChange, placeholder, required=true, readOnly=false }) {
  return (
    <div className="flex flex-col">
      {label && <label className="mb-1 text-gray-300 font-medium">{label}</label>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        readOnly={readOnly}
        className={`p-2 rounded bg-gray-700 text-white focus:outline-none w-full ${readOnly ? "cursor-not-allowed opacity-70" : ""}`}
      />
    </div>
  );
}
