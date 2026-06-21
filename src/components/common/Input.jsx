// src/components/common/Input.jsx
const Input = ({ label, ...props }) => {
  return (
    <div className="mb-3">
      <label className="block text-sm mb-1">{label}</label>
      <input
        {...props}
        className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default Input;