const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-3">

          <div className="text-center flex flex-col text-gray-400 text-sm text-white">
            <h1>Designed & Developed by</h1>
            <h1>Sunkara Lakshmi Durga Prasad</h1> 
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm text-white">
              © {new Date().getFullYear()} Sunkara Lakshmi Durga Prasad.
            </p>
            <p className="text-gray-500 text-xs mt-1 text-white">
              All Rights Reserved.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;