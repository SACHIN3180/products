
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">

        <h2 className="text-2xl font-bold text-cyan-400">
          React Router Demo
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-6">
          <Link
            to="/"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
          >
            About
          </Link>

          <Link
            to="/services"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
          >
            Services
          </Link>
          <Link
            to="/product"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
          >
            Product
          </Link>
          <Link
            to="/product-api"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
          >
            Product API
          </Link>
          <Link
            to="/product-details"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
          >
            Product Details
          </Link>

          <Link
            to="/contact"
            className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
          >
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
