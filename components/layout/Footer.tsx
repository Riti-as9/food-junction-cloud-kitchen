import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-auto">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-display text-2xl text-white mb-4">
              [YOUR BRAND NAME]
            </h3>
            <p className="text-neutral-400 max-w-md">
              Premium cloud kitchen delivering fresh, delicious meals straight to your door.
              Quality ingredients, expert preparation, delivered with care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-neutral-400">
                Email: hello@yourbrand.com
              </li>
              <li className="text-neutral-400">
                Phone: (555) 123-4567
              </li>
              <li className="text-neutral-400">
                Hours: 10 AM - 10 PM Daily
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-500">
          <p>&copy; {currentYear} [YOUR BRAND NAME]. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
