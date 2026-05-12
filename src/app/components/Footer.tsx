import React from 'react';
import { useNavigate } from 'react-router';
import { Package, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-[#0a0a0f]/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)]">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
                303 Services
              </span>
            </div>
            <p className="text-gray-400">
              Premium order tracking with cutting-edge technology and worldwide coverage.
            </p>
          </div>

          <div>
            <h3 className="text-white mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">Discord Services</li>
              <li className="hover:text-white transition-colors cursor-pointer">Nitro Boosts</li>
              <li className="hover:text-white transition-colors cursor-pointer">VPS Hosting</li>
              <li className="hover:text-white transition-colors cursor-pointer">Custom Development</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">Track Order</li>
              <li className="hover:text-white transition-colors cursor-pointer">FAQ</li>
              <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>support@303services.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Global Coverage</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">
              © 2026 303 Services. All rights reserved.
            </p>
            <div className="flex gap-4">
              <span
                onClick={() => navigate('/privacy')}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </span>
              <span
                onClick={() => navigate('/terms')}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                Terms of Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
