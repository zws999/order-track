import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Package, TrendingUp, CheckCircle, XCircle, Edit2, Trash2, Search, LogOut } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { PremiumButton } from '../components/PremiumButton';
import { useTracking, ProductCategory, TrackingStatus } from '../../contexts/TrackingContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { format } from 'date-fns';

interface CreateAWBForm {
  customerName: string;
  productType: ProductCategory;
  destination: string;
  estimatedDelivery: string;
  currentStatus: TrackingStatus;
  notes: string;
}

export function OwnerDashboard() {
  const { entries, addEntry, deleteEntry, addStatusUpdate } = useTracking();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState<CreateAWBForm>({
    customerName: '',
    productType: 'Discord Services',
    destination: '',
    estimatedDelivery: '',
    currentStatus: 'Order Received',
    notes: ''
  });

  const productCategories: ProductCategory[] = [
    'Discord Services',
    'Nitro Boosts',
    'VPS Hosting',
    'Website Development',
    'Custom Bots',
    'Gaming Products',
    'Digital Products',
    'Premium Accounts',
    'Other'
  ];

  const allStatuses: TrackingStatus[] = [
    'Order Received',
    'Processing',
    'Packed',
    'In Transit',
    'Arrived at Local Facility',
    'Out for Delivery',
    'Delivered',
    'Delivery Failed',
    'Returned'
  ];

  const stats = {
    total: entries.length,
    delivered: entries.filter(e => e.currentStatus === 'Delivered').length,
    inTransit: entries.filter(e => ['In Transit', 'Out for Delivery'].includes(e.currentStatus)).length,
    failed: entries.filter(e => ['Delivery Failed', 'Returned'].includes(e.currentStatus)).length
  };

  const handleCreateAWB = (e: React.FormEvent) => {
    e.preventDefault();
    addEntry(formData);
    toast.success('AWB created successfully!');
    setShowCreateModal(false);
    setFormData({
      customerName: '',
      productType: 'Discord Services',
      destination: '',
      estimatedDelivery: '',
      currentStatus: 'Order Received',
      notes: ''
    });
  };

  const handleDeleteAWB = (awb: string) => {
    if (confirm(`Are you sure you want to delete AWB ${awb}?`)) {
      deleteEntry(awb);
      toast.success('AWB deleted successfully!');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/');
  };

  const filteredEntries = entries.filter(entry =>
    entry.awb.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#12121b] to-[#0a0a0f]">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.15),transparent_70%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4"
          >
            <div>
              <h1 className="text-white mb-2">Owner Dashboard</h1>
              <p className="text-gray-400">Manage all tracking entries and orders</p>
            </div>
            <div className="flex gap-3">
              <PremiumButton variant="secondary" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </PremiumButton>
              <PremiumButton onClick={() => setShowCreateModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create AWB
              </PremiumButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <GlassCard className="p-6" hover glow>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 mb-1">Total Orders</p>
                  <h2 className="text-white">{stats.total}</h2>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6" hover glow>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 mb-1">In Transit</p>
                  <h2 className="text-white">{stats.inTransit}</h2>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6" hover glow>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 mb-1">Delivered</p>
                  <h2 className="text-white">{stats.delivered}</h2>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6" hover glow>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 mb-1">Failed</p>
                  <h2 className="text-white">{stats.failed}</h2>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6">
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by AWB, customer name, or destination..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-gray-400">AWB</th>
                      <th className="text-left py-3 px-4 text-gray-400">Customer</th>
                      <th className="text-left py-3 px-4 text-gray-400">Product</th>
                      <th className="text-left py-3 px-4 text-gray-400">Destination</th>
                      <th className="text-left py-3 px-4 text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 text-gray-400">Est. Delivery</th>
                      <th className="text-right py-3 px-4 text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEntries.map((entry, idx) => (
                      <motion.tr
                        key={entry.awb}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + idx * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span
                            onClick={() => navigate(`/track/${entry.awb}`)}
                            className="text-indigo-400 hover:text-indigo-300 cursor-pointer"
                          >
                            {entry.awb}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-white">{entry.customerName}</td>
                        <td className="py-4 px-4 text-gray-400">{entry.productType}</td>
                        <td className="py-4 px-4 text-gray-400">{entry.destination}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-lg text-sm ${
                            entry.currentStatus === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                            entry.currentStatus === 'In Transit' ? 'bg-blue-500/20 text-blue-400' :
                            entry.currentStatus === 'Delivery Failed' ? 'bg-red-500/20 text-red-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {entry.currentStatus}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-400">
                          {format(new Date(entry.estimatedDelivery), 'MMM dd, yyyy')}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => navigate(`/track/${entry.awb}`)}
                              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-indigo-400"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteAWB(entry.awb)}
                              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-red-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-2xl"
          >
            <GlassCard className="p-8" glow>
              <h2 className="mb-6 text-white">Create New AWB</h2>
              <form onSubmit={handleCreateAWB} className="space-y-4">
                <div>
                  <label className="block text-gray-400 mb-2">Customer Name</label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Product Type</label>
                  <select
                    value={formData.productType}
                    onChange={(e) => setFormData({ ...formData, productType: e.target.value as ProductCategory })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    {productCategories.map(cat => (
                      <option key={cat} value={cat} className="bg-[#12121b]">{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Destination (City, Country)</label>
                  <input
                    type="text"
                    required
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Current Status</label>
                  <select
                    value={formData.currentStatus}
                    onChange={(e) => setFormData({ ...formData, currentStatus: e.target.value as TrackingStatus })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    {allStatuses.map(status => (
                      <option key={status} value={status} className="bg-[#12121b]">{status}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Estimated Delivery Date</label>
                  <input
                    type="date"
                    required
                    value={formData.estimatedDelivery}
                    onChange={(e) => setFormData({ ...formData, estimatedDelivery: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Notes (Optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <PremiumButton type="submit" className="flex-1">
                    Create AWB
                  </PremiumButton>
                  <PremiumButton
                    type="button"
                    variant="secondary"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </PremiumButton>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </div>
  );
}
