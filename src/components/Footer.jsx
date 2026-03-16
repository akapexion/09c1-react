import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white font-[poppins]">

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-extrabold text-sm">L</span>
            </div>
            <span className="text-xl font-bold tracking-wide">Logo</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your one-stop destination for quality products and seamless shopping experiences.
          </p>
          {/* Social Icons */}
          <div className="flex gap-3 mt-2">
            {['f', 'in', 'tw', 'yt'].map((s) => (
              <a key={s} href="#" className="w-9 h-9 bg-gray-800 hover:bg-red-600 border border-gray-700 rounded-lg flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-all duration-200">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-red-500">Quick Links</h3>
          <ul className="flex flex-col gap-2">
            {['Home', 'About Us', 'Products', 'Categories', 'Deals'].map((link) => (
              <li key={link}>
                <a href="#" className="text-gray-400 hover:text-white text-sm flex items-center gap-2 group transition-colors duration-200">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-red-500">Support</h3>
          <ul className="flex flex-col gap-2">
            {['FAQ', 'Shipping Policy', 'Returns', 'Track Order', 'Contact Us'].map((link) => (
              <li key={link}>
                <a href="#" className="text-gray-400 hover:text-white text-sm flex items-center gap-2 group transition-colors duration-200">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-red-500">Newsletter</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Subscribe to get the latest deals and product updates.
          </p>
          <div className="flex flex-col gap-2 mt-1">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 border border-gray-700 focus:border-red-500 outline-none text-sm text-white placeholder-gray-500 rounded-lg px-4 py-2.5 transition-colors duration-200"
            />
            <button className="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-sm font-medium py-2.5 rounded-lg transition-all duration-200">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Logo. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Cookies</a>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer