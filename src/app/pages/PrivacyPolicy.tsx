import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, Database, Settings, Globe, Lock, User, RefreshCw, MessageCircle } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PremiumButton } from '../components/PremiumButton';

export function PrivacyPolicy() {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#12121b] to-[#0a0a0f] relative overflow-hidden">
      <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 bg-[length:200%_200%]" />
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />

      <motion.div
        className="fixed w-32 h-32 rounded-full pointer-events-none z-50 mix-blend-screen"
        animate={{
          x: mousePosition.x - 64,
          y: mousePosition.y - 64,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 200
        }}
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, rgba(99,102,241,0.3) 50%, transparent 70%)',
          filter: 'blur(20px)'
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <PremiumButton variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </PremiumButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-8 md:p-12" glow>
            <div className="text-center mb-12">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.6)]">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h1 className="mb-4 bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
                Privacy Policy
              </h1>
              <p className="text-gray-300 mb-2">303 Services / 303 Shop</p>
              <p className="text-gray-400">Last Updated: May 9, 2026</p>
            </div>

            <div className="space-y-8">
              <div className="text-center mb-8 p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl border border-cyan-500/30">
                <p className="text-gray-300">
                  Welcome to 303 Services / 303 Shop. By using our website, products, or services, you automatically agree to the terms outlined below.
                </p>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                    <Database className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">📌 1. Information We Collect</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Email address</li>
                      <li>• Username or account information</li>
                      <li>• Payment-related information processed securely through third-party providers</li>
                      <li>• Device / browser information</li>
                      <li>• Order history and purchased products</li>
                      <li>• Messages sent through support or contact forms</li>
                    </ul>
                    <div className="mt-4 p-3 bg-red-500/10 rounded-lg border border-red-500/30">
                      <p className="text-red-300">⚠️ We do NOT store sensitive payment information such as full credit card details.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">🛠️ 2. How We Use Your Information</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Process and deliver digital products or services</li>
                      <li>• Provide customer support</li>
                      <li>• Prevent fraud, abuse, or unauthorized access</li>
                      <li>• Improve website performance and user experience</li>
                      <li>• Send important updates regarding purchases or services</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">💻 3. Digital Products</h3>
                    <p className="text-gray-300">
                      303 Shop primarily sells digital products and online services. Due to the nature of digital content, products may become instantly accessible after purchase.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">🌐 4. Third-Party Services</h3>
                    <p className="text-gray-300">
                      We may use trusted third-party services including payment processors, hosting providers, analytics services, and authentication systems. These services may process limited user data required for functionality and security.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/30"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">🔐 5. Data Security</h3>
                    <p className="text-gray-300">
                      We take reasonable measures to protect user data from unauthorized access, misuse, or disclosure. However, no online service can guarantee absolute security.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">👤 6. Account Responsibility</h3>
                    <p className="text-gray-300">
                      Users are responsible for maintaining the confidentiality of their account information. Sharing accounts, abusing services, or attempting unauthorized access may result in suspension or termination.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">🔄 7. Changes to This Policy</h3>
                    <p className="text-gray-300">
                      We reserve the right to update or modify this Privacy Policy at any time without prior notice. Continued use of our services means you accept any updated terms.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">📩 8. Contact</h3>
                    <p className="text-gray-300">
                      For support or legal inquiries, contact us through the official support channels listed on our platform.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-12 pt-8 border-t border-white/10 text-center">
                <p className="text-gray-300">
                  303 Services / 303 Shop - All rights reserved.
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
