import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { BookOpen, Shield } from "lucide-react";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Trust from "./pages/Trust";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Access from "./pages/Access";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#FFFDF0] text-stone-800 font-sans selection:bg-yellow-200">
        <header className="border-b border-yellow-200/50 bg-[#FFFCDE]/80 backdrop-blur-md sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-yellow-400 text-yellow-900 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all group-hover:-translate-y-0.5">
                <BookOpen size={18} strokeWidth={2.5} />
              </div>
              <span className="font-semibold text-xl tracking-tight text-stone-900">Nextra</span>
            </Link>
            <nav className="flex items-center gap-1 md:gap-4">
              <Link
                to="/about"
                className="hidden md:block text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors px-3 py-1.5 rounded-full hover:bg-yellow-100/50"
              >
                About Us
              </Link>
              <Link
                to="/trust"
                className="hidden md:block text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors px-3 py-1.5 rounded-full hover:bg-yellow-100/50"
              >
                Trust
              </Link>
              <Link
                to="/contact"
                className="hidden md:block text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors px-3 py-1.5 rounded-full hover:bg-yellow-100/50"
              >
                Contact
              </Link>
              <Link
                to="/admin"
                className="flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors px-3 py-1.5 rounded-full hover:bg-yellow-100/50"
              >
                <Shield size={16} />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/trust" element={<Trust />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/access" element={<Access />} />
          </Routes>
        </main>

        <footer className="border-t border-yellow-200/50 bg-[#FFFCDE]/50 mt-auto">
          <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 opacity-80">
              <BookOpen size={16} className="text-yellow-600" />
              <span className="font-medium text-stone-700 text-sm">© {new Date().getFullYear()} Nextra Tutor. All rights reserved.</span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-stone-500">
              <Link to="/about" className="hover:text-stone-900 transition-colors">About Us</Link>
              <Link to="/trust" className="hover:text-stone-900 transition-colors">Trust</Link>
              <Link to="/contact" className="hover:text-stone-900 transition-colors">Contact</Link>
              <Link to="/privacy" className="hover:text-stone-900 transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

