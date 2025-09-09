import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
<div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / App name */}
        <h1 className="text-xl font-bold tracking-wide">Hospital Queue</h1>

       {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8">
        <li><Link to="/"  className="hover:text-blue-400 transition-colors duration-300">Home</Link></li>
        <li><Link to="/about" className="hover:text-blue-400 transition-colors duration-300">About</Link></li>
        <li><Link to="/services" className="hover:text-blue-400 transition-colors duration-300">Services</Link> </li>
        <li><Link to="/contact" className="hover:text-blue-400 transition-colors duration-300"> Contact</Link></li>
         <li><Link to="/queue"className="hover:text-blue-400 transition-colors duration-300">Queue</Link></li>
        <li><Link to="/dashboard" className="hover:text-gray-200 transition">Dashboard</Link></li>
      </ul>

       <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu (with Animation*/}
      <AnimatePresence>
      {isOpen && (
        <motion.div 
        className="md:hidden bg-gray-800"
         initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <ul className="flex flex-col items-center gap-4 py-4">
            <li><Link to="/" className="hover:text-yellow-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Home</Link></li>
              
            <li><Link to="/about" className="hover:text-yellow-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>About</Link></li>
            <li><Link to="/services" className="hover:text-yellow-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Services</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Contact</Link></li>
            <li><Link to="/queue" className="hover:text-yellow-400 transition-colors duration-300" onClick={() => setIsOpen(false)}>Queue</Link></li>
            <li><Link to="/dashboard" className="hover:text-gray-200 transition">Dashboard</Link></li>

          </ul>
        </motion.div>
      )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
