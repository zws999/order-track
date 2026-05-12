import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, FileText, CheckCircle, Shield, CreditCard, Truck, XCircle, AlertTriangle, RefreshCw, MessageCircle, Calendar } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PremiumButton } from '../components/PremiumButton';

export function TermsOfService() {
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
      <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 bg-[length:200%_200%]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />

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
          background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, rgba(139,92,246,0.3) 50%, transparent 70%)',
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
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.6)]">
                <FileText className="w-10 h-10 text-white" />
              </div>
              <h1 className="mb-4 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                Terms of Service
              </h1>
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>Effective Date: March 3, 2025</span>
              </div>
            </div>

            <div className="space-y-8">
              <div className="text-center mb-8 p-6 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl border border-indigo-500/30">
                <h2 className="text-white mb-2">✨ Welcome to 303 Services / Shop</h2>
                <p className="text-gray-300">By using our services, you agree to these Terms.</p>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">📖 1. Acceptance</h3>
                    <p className="text-gray-300">Using our services means you fully agree to these Terms. 🚫</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">✅ 2. Eligibility</h3>
                    <p className="text-gray-300">You must be 14+ to use or purchase from us.</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">🔒 3. Account</h3>
                    <p className="text-gray-300">You are responsible for your account and all activity under it.</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">🛍️ 4. Services</h3>
                    <p className="text-gray-300 mb-2">We provide digital products/services.</p>
                    <p className="text-gray-400">We may change, update, or remove services anytime.</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">💳 5. Payments</h3>
                    <p className="text-gray-300 mb-3">Payments must be completed before delivery.</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-lg border border-blue-500/30">PayPal</span>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-lg border border-purple-500/30">Revolut</span>
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-lg border border-green-500/30">PaysafeCard</span>
                      <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-lg border border-orange-500/30">Bitcoin</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-3">🚚 6. Delivery</h3>
                    <p className="text-gray-300 mb-2">Digital delivery only.</p>
                    <p className="text-indigo-300 mb-2">⏰ 1–24 Hours</p>
                    <p className="text-gray-400">💸 Fees: 1%–10%</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="p-6 bg-red-500/10 rounded-2xl border border-red-500/30"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center flex-shrink-0">
                    <XCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">❌ 7. Refunds</h3>
                    <p className="text-red-300">All sales are final. No refunds.</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">🚫 8. Rules</h3>
                    <p className="text-gray-300">No abuse, reselling, leaking, or illegal use.</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">⚠️ 9. Liability</h3>
                    <p className="text-gray-300">We are not responsible for losses, downtime, or issues outside our control.</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">🔄 10. Changes</h3>
                    <p className="text-gray-300">We may update these Terms anytime without notice.</p>
                  </div>
                </div>
              </motion.div>

              <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">📩 11. Contact</h3>
                    <p className="text-gray-300">Support available via official channels.</p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-12 pt-8 border-t border-white/10 text-center">
                <p className="text-gray-300">
                  303 Services / Shop © 2025 ✨
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
