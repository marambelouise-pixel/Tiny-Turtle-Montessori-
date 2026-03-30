import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sky-900 text-sky-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div className="col-span-1 md:col-span-1">
            <a href="#home" className="flex items-center space-x-2 mb-6">
              <img src="/images/padlet_img_v4_0.jpg" alt="Tiny Turtles Montessori Logo" className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Tiny Turtles Montessori
              </span>
            </a>
            <p className="text-sm leading-relaxed mb-6">
              Inspiring young minds for lifelong success. A premier Montessori preparatory school located in the serene environment of Borrowdale, Harare.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=100087215474937" target="_blank" rel="noopener noreferrer" className="text-sky-300 hover:text-amber-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-sky-300 hover:text-amber-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-sky-300 hover:text-amber-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-sm hover:text-amber-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#academics" className="text-sm hover:text-amber-400 transition-colors">Academics</a>
              </li>
              <li>
                <a href="#school-life" className="text-sm hover:text-amber-400 transition-colors">School Life</a>
              </li>
              <li>
                <a href="#admissions" className="text-sm hover:text-amber-400 transition-colors">Admissions</a>
              </li>
              <li>
                <a href="#contact" className="text-sm hover:text-amber-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-serif text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">
                  61 A Drew Road, Kambanji/Chisipite<br />
                  Harare, Zimbabwe
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-400 shrink-0" />
                <span className="text-sm">0774 102 733</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-400 shrink-0" />
                <span className="text-sm">tinyturtlesmontessori@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sky-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-sky-300">
            &copy; {new Date().getFullYear()} Tiny Turtles Montessori. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-sky-300 hover:text-sky-100 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-sky-300 hover:text-sky-100 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
