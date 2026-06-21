const FormCard = ({ children, title }) => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white shadow-md p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold mb-4 text-center">{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default FormCard;