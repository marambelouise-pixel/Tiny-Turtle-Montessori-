import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Turtle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Turtle className="h-8 w-8 text-amber-500" />
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Tiny Turtle Montessori
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Inspiring young minds for lifelong success. A premier Montessori preparatory school located in the serene environment of Borrowdale, Harare.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-amber-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-amber-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-amber-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-sm hover:text-amber-500 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/academics" className="text-sm hover:text-amber-500 transition-colors">Academics</Link>
              </li>
              <li>
                <Link to="/school-life" className="text-sm hover:text-amber-500 transition-colors">School Life</Link>
              </li>
              <li>
                <Link to="/admissions" className="text-sm hover:text-amber-500 transition-colors">Admissions</Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-amber-500 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-serif text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">
                  123 Serene Avenue, Borrowdale<br />
                  Harare, Zimbabwe
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-500 shrink-0" />
                <span className="text-sm">+263 242 123 456</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-500 shrink-0" />
                <span className="text-sm">admissions@tinyturtles.co.zw</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-stone-500">
            &copy; {new Date().getFullYear()} Tiny Turtle Montessori. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-stone-500 hover:text-stone-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
