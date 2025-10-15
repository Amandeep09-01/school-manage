import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 mt-0 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        
        {/* Brand Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Image src="/school.svg" alt="School logo" width={30} height={30} />
            <span className="font-bold text-xl text-indigo-600 dark:text-indigo-400">
              MySchool
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Empowering students through technology and education.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/dashboard" className="hover:text-indigo-500">Dashboard</a></li>
            <li><a href="/subjects" className="hover:text-indigo-500">Subjects</a></li>
            <li><a href="/grades" className="hover:text-indigo-500">Grades</a></li>
            <li><a href="/attendance" className="hover:text-indigo-500">Attendance</a></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/help" className="hover:text-indigo-500">Help Center</a></li>
            <li><a href="/contact" className="hover:text-indigo-500">Contact Us</a></li>
            <li><a href="/faq" className="hover:text-indigo-500">FAQs</a></li>
            <li><a href="/feedback" className="hover:text-indigo-500">Feedback</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Follow Us</h4>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-indigo-500"><FaFacebook /></a>
            <a href="#" className="hover:text-indigo-500"><FaTwitter /></a>
            <a href="#" className="hover:text-indigo-500"><FaInstagram /></a>
            <a href="#" className="hover:text-indigo-500"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 dark:border-gray-800 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} MySchool. All rights reserved. | Built with ❤️ using Next.js
      </div>
    </footer>
  );
}
