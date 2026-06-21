// src/components/common/Button.jsx
const Button = ({ children, loading, ...props }) => {
  return (
    <button
      {...props}
      className="w-full bg-blue-600 text-white py-2 rounded flex justify-center"
    >
      {loading ? (
        <div className="w-5 h-5 border-2 border-gray-300 border-t-white rounded-full animate-spin"></div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;