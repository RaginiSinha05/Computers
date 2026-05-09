import { Laptop, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { CONTACT_INFO } from "../constants";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Logo className="w-10 h-10" />
              <span className="font-sans font-bold text-2xl tracking-tight text-gray-900">
                SOS <span className="text-blue-600">Computers</span>
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed font-medium italic">
              "{CONTACT_INFO.tagline}"
            </p>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-tighter">
              {CONTACT_INFO.authorized}
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.instagram} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">Home</a></li>
              <li><a href="#courses" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">Our Courses</a></li>
              <li><a href="#feedback" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">Feedback</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-xs">Top Courses</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">MS Office</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">Tally Prime</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">AutoCAD</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors font-medium">CCC / CCC+</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-8 uppercase tracking-widest text-xs">Contact Information</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-500">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <span className="text-sm">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-500">
                <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="text-sm font-medium">{CONTACT_INFO.phones.join(" / ")}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-500">
                <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                <span className="text-sm font-medium">{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} SOS Computers. All rights reserved. Designed with ❤️ in Vadodara.
          </p>
        </div>
      </div>
    </footer>
  );
}
