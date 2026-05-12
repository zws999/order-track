import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Search, Package, TrendingUp, Shield, Zap, Globe } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PremiumButton } from '../components/PremiumButton';
import { useTracking } from '../../contexts/TrackingContext';
import { useAuth } from '../../contexts/AuthContext';

export function HomePage() {
  const [awbInput, setAwbInput] = useState('');
  const navigate = useNavigate();
  const { entries } = useTracking();
  const { isOwner } = useAuth();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (awbInput.trim()) {
      navigate(`/track/${awbInput.trim()}`);
    }
  };

  const stats = {
    totalOrders: entries.length,
    delivered: entries.filter(e => e.currentStatus === 'Delivered').length,
    inTransit: entries.filter(e => ['In Transit', 'Out for Delivery'].includes(e.currentStatus)).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#12121b] to-[#0a0a0f]">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)]" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.h1
              className="mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="block text-6xl md:text-8xl bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent mb-4">
                303 Services
              </span>
              <span className="block text-2xl md:text-4xl text-indigo-300">
                Premium Order Tracking
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400 max-w-2xl mx-auto mb-12"
            >
              Track your premium digital products and services with cutting-edge technology.
              Instant delivery, worldwide access, absolute precision.
            </motion.p>

            <motion.form
              onSubmit={handleTrack}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <GlassCard className="p-2" glow>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={awbInput}
                      onChange={(e) => setAwbInput(e.target.value)}
                      placeholder="Enter your AWB tracking number (e.g., 303-TRK-X8K2M)"
                      className="w-full bg-white/5 border-0 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </div>
                  <PremiumButton type="submit" size="lg">
                    Track Order
                  </PremiumButton>
                </div>
              </GlassCard>
            </motion.form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
          >
            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2 text-white">{stats.totalOrders}</h3>
              <p className="text-gray-400">Total Orders</p>
            </GlassCard>

            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2 text-white">{stats.inTransit}</h3>
              <p className="text-gray-400">In Transit</p>
            </GlassCard>

            <GlassCard className="p-8 text-center" hover>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2 text-white">{stats.delivered}</h3>
              <p className="text-gray-400">Delivered</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          >
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center">
                <Zap className="w-10 h-10 text-indigo-400" />
              </div>
              <h3 className="mb-2 text-white">Instant Delivery</h3>
              <p className="text-gray-400">Digital products delivered within minutes</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center">
                <Globe className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="mb-2 text-white">Global Access</h3>
              <p className="text-gray-400">Digital services accessible worldwide, 24/7</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center">
                <Shield className="w-10 h-10 text-purple-400" />
              </div>
              <h3 className="mb-2 text-white">Secure & Private</h3>
              <p className="text-gray-400">Your data is encrypted and protected</p>
            </div>
          </motion.div>

          {isOwner && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="text-center"
            >
              <GlassCard className="p-12 max-w-4xl mx-auto">
                <h2 className="mb-6 text-white">Recent Activity</h2>
                <div className="space-y-4">
                  {entries.slice(0, 3).map((entry, idx) => (
                    <motion.div
                      key={entry.awb}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.4 + idx * 0.1 }}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                      onClick={() => navigate(`/track/${entry.awb}`)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                          <Package className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-left">
                          <p className="text-white">{entry.awb}</p>
                          <p className="text-gray-400">{entry.productType} • {entry.destination}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          entry.currentStatus === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                          entry.currentStatus === 'In Transit' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {entry.currentStatus}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
