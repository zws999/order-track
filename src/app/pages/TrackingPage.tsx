import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Package, MapPin, Clock, CheckCircle, XCircle, ArrowLeft, Calendar } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PremiumButton } from '../components/PremiumButton';
import { useTracking, TrackingStatus } from '../../contexts/TrackingContext';
import { format } from 'date-fns';

const statusIcons: Record<TrackingStatus, React.ReactNode> = {
  'Order Received': <Package className="w-5 h-5" />,
  'Processing': <Clock className="w-5 h-5" />,
  'Packed': <Package className="w-5 h-5" />,
  'In Transit': <MapPin className="w-5 h-5" />,
  'Arrived at Local Facility': <MapPin className="w-5 h-5" />,
  'Out for Delivery': <Package className="w-5 h-5" />,
  'Delivered': <CheckCircle className="w-5 h-5" />,
  'Delivery Failed': <XCircle className="w-5 h-5" />,
  'Returned': <XCircle className="w-5 h-5" />
};

const statusColors: Record<TrackingStatus, string> = {
  'Order Received': 'from-gray-500 to-gray-600',
  'Processing': 'from-yellow-500 to-orange-500',
  'Packed': 'from-blue-500 to-indigo-500',
  'In Transit': 'from-cyan-500 to-blue-600',
  'Arrived at Local Facility': 'from-purple-500 to-indigo-600',
  'Out for Delivery': 'from-indigo-500 to-purple-600',
  'Delivered': 'from-green-500 to-emerald-600',
  'Delivery Failed': 'from-red-500 to-rose-600',
  'Returned': 'from-orange-500 to-red-600'
};

export function TrackingPage() {
  const { awb } = useParams<{ awb: string }>();
  const navigate = useNavigate();
  const { getEntry } = useTracking();

  const entry = awb ? getEntry(awb) : undefined;

  if (!entry) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#12121b] to-[#0a0a0f] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <GlassCard className="p-12 text-center max-w-md">
            <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h2 className="mb-4 text-white">Tracking Number Not Found</h2>
            <p className="text-gray-400 mb-6">
              We couldn't find any shipment with AWB: {awb}
            </p>
            <PremiumButton onClick={() => navigate('/')}>
              Back to Home
            </PremiumButton>
          </GlassCard>
        </motion.div>
      </div>
    );
  }

  const allStatuses: TrackingStatus[] = [
    'Order Received',
    'Processing',
    'Packed',
    'In Transit',
    'Arrived at Local Facility',
    'Out for Delivery',
    'Delivered'
  ];

  const currentIndex = allStatuses.indexOf(entry.currentStatus);
  const progress = ((currentIndex + 1) / allStatuses.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#12121b] to-[#0a0a0f]">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.15),transparent_70%)]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <PremiumButton
              variant="ghost"
              onClick={() => navigate('/')}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </PremiumButton>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <GlassCard className="p-8" glow>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <p className="text-gray-400 mb-1">Tracking Number</p>
                      <h1 className="text-white">{entry.awb}</h1>
                    </div>
                    <span className={`px-4 py-2 rounded-xl bg-gradient-to-r ${statusColors[entry.currentStatus]} text-white shadow-lg`}>
                      {entry.currentStatus}
                    </span>
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Delivery Progress</span>
                      <span className="text-indigo-400">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.6)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 mb-1">Customer</p>
                      <p className="text-white">{entry.customerName}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 mb-1">Destination</p>
                      <p className="text-white">{entry.destination}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 mb-1">Product Type</p>
                      <p className="text-white">{entry.productType}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 mb-1">Est. Delivery</p>
                      <p className="text-white">{format(new Date(entry.estimatedDelivery), 'MMM dd, yyyy')}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <GlassCard className="p-8">
                  <h2 className="mb-6 text-white flex items-center gap-2">
                    <Clock className="w-6 h-6 text-indigo-400" />
                    Tracking Timeline
                  </h2>

                  <div className="space-y-6">
                    {[...entry.updates].reverse().map((update, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="relative pl-8 pb-6 border-l-2 border-indigo-500/30 last:border-0"
                      >
                        <div className={`absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-gradient-to-br ${statusColors[update.status]} flex items-center justify-center shadow-lg`}>
                          {statusIcons[update.status]}
                        </div>

                        <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-white">{update.status}</h4>
                            <span className="text-gray-400">
                              {format(new Date(update.timestamp), 'MMM dd, HH:mm')}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-400 mb-1">
                            <MapPin className="w-4 h-4" />
                            <span>{update.location}</span>
                          </div>
                          {update.note && (
                            <p className="text-gray-500 mt-2">{update.note}</p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <GlassCard className="p-6">
                  <h3 className="mb-4 text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-400" />
                    Shipment Info
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Created</span>
                      <span className="text-white">{format(new Date(entry.createdAt), 'MMM dd, yyyy')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Est. Delivery</span>
                      <span className="text-green-400">{format(new Date(entry.estimatedDelivery), 'MMM dd, yyyy')}</span>
                    </div>
                    {entry.notes && (
                      <div className="pt-3 border-t border-white/10">
                        <p className="text-gray-400 mb-1">Notes</p>
                        <p className="text-white">{entry.notes}</p>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <GlassCard className="p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/30">
                  <h3 className="mb-3 text-white">Need Help?</h3>
                  <p className="text-gray-400 mb-4">
                    Contact our 24/7 support team for assistance with your order.
                  </p>
                  <PremiumButton variant="secondary" className="w-full">
                    Contact Support
                  </PremiumButton>
                </GlassCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
