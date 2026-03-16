import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg font-[poppins]">
      <div className="px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-red-600 font-extrabold text-sm">L</span>
          </div>
          <span className="text-xl font-bold tracking-wide">Logo</span>
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-1">
          <li>
            <Link to="/" className="px-4 py-2 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/15 transition-all duration-200 cursor-pointer">
              Categories
            </Link>
          </li>
          <li>
            <Link to="/products" className="px-4 py-2 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/15 transition-all duration-200 cursor-pointer">
              Products
            </Link>
          </li>
        </ul>

        {/* Toggle Button */}
        <button className="flex items-center gap-2 px-4 py-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-medium rounded-lg transition-all duration-200 active:scale-95">
          <span>Toggle</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

      </div>
    </nav>
  );
};

export default Navbar;