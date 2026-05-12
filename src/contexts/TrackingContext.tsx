import React, { createContext, useContext, useState, useEffect } from 'react';

export type TrackingStatus =
  | 'Order Received'
  | 'Processing'
  | 'Packed'
  | 'In Transit'
  | 'Arrived at Local Facility'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Delivery Failed'
  | 'Returned';

export type ProductCategory =
  | 'Discord Services'
  | 'Nitro Boosts'
  | 'VPS Hosting'
  | 'Website Development'
  | 'Custom Bots'
  | 'Gaming Products'
  | 'Digital Products'
  | 'Premium Accounts'
  | 'Other';

export interface TrackingUpdate {
  status: TrackingStatus;
  timestamp: string;
  location: string;
  note?: string;
}

export interface TrackingEntry {
  awb: string;
  customerName: string;
  productType: ProductCategory;
  destination: string;
  currentStatus: TrackingStatus;
  estimatedDelivery: string;
  createdAt: string;
  updates: TrackingUpdate[];
  notes?: string;
}

interface TrackingContextType {
  entries: TrackingEntry[];
  addEntry: (entry: Omit<TrackingEntry, 'awb' | 'createdAt' | 'updates'>) => void;
  updateEntry: (awb: string, updates: Partial<TrackingEntry>) => void;
  deleteEntry: (awb: string) => void;
  getEntry: (awb: string) => TrackingEntry | undefined;
  addStatusUpdate: (awb: string, update: TrackingUpdate) => void;
}

const TrackingContext = createContext<TrackingContextType | undefined>(undefined);

function generateAWB(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const randomStr = Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `303-TRK-${randomStr}`;
}

const initialEntries: TrackingEntry[] = [
  {
    awb: '303-TRK-X8K2M',
    customerName: 'Alex Johnson',
    productType: 'Discord Services',
    destination: 'New York, USA',
    currentStatus: 'In Transit',
    estimatedDelivery: '2026-05-15',
    createdAt: '2026-05-10T08:00:00Z',
    notes: 'Priority delivery requested',
    updates: [
      {
        status: 'Order Received',
        timestamp: '2026-05-10T08:00:00Z',
        location: 'Processing Center',
        note: 'Order confirmed and received'
      },
      {
        status: 'Processing',
        timestamp: '2026-05-10T10:30:00Z',
        location: 'Processing Center',
        note: 'Order is being prepared'
      },
      {
        status: 'Packed',
        timestamp: '2026-05-10T14:00:00Z',
        location: 'Warehouse',
        note: 'Package securely packed'
      },
      {
        status: 'In Transit',
        timestamp: '2026-05-11T06:00:00Z',
        location: 'International Hub',
        note: 'Package departed for destination'
      }
    ]
  },
  {
    awb: '303-TRK-9F7LQ',
    customerName: 'Sarah Chen',
    productType: 'Nitro Boosts',
    destination: 'London, UK',
    currentStatus: 'Delivered',
    estimatedDelivery: '2026-05-11',
    createdAt: '2026-05-08T12:00:00Z',
    updates: [
      {
        status: 'Order Received',
        timestamp: '2026-05-08T12:00:00Z',
        location: 'Processing Center'
      },
      {
        status: 'Processing',
        timestamp: '2026-05-08T15:00:00Z',
        location: 'Processing Center'
      },
      {
        status: 'Packed',
        timestamp: '2026-05-09T08:00:00Z',
        location: 'Warehouse'
      },
      {
        status: 'In Transit',
        timestamp: '2026-05-09T18:00:00Z',
        location: 'International Hub'
      },
      {
        status: 'Arrived at Local Facility',
        timestamp: '2026-05-10T22:00:00Z',
        location: 'London Distribution Center'
      },
      {
        status: 'Out for Delivery',
        timestamp: '2026-05-11T07:00:00Z',
        location: 'London, UK'
      },
      {
        status: 'Delivered',
        timestamp: '2026-05-11T14:30:00Z',
        location: 'London, UK',
        note: 'Successfully delivered to customer'
      }
    ]
  }
];

export function TrackingProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<TrackingEntry[]>(() => {
    const saved = localStorage.getItem('303_tracking_entries');
    return saved ? JSON.parse(saved) : initialEntries;
  });

  useEffect(() => {
    localStorage.setItem('303_tracking_entries', JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry: Omit<TrackingEntry, 'awb' | 'createdAt' | 'updates'>) => {
    const newEntry: TrackingEntry = {
      ...entry,
      awb: generateAWB(),
      createdAt: new Date().toISOString(),
      updates: [
        {
          status: entry.currentStatus,
          timestamp: new Date().toISOString(),
          location: 'Processing Center',
          note: 'Order created'
        }
      ]
    };
    setEntries(prev => [...prev, newEntry]);
  };

  const updateEntry = (awb: string, updates: Partial<TrackingEntry>) => {
    setEntries(prev => prev.map(entry =>
      entry.awb === awb ? { ...entry, ...updates } : entry
    ));
  };

  const deleteEntry = (awb: string) => {
    setEntries(prev => prev.filter(entry => entry.awb !== awb));
  };

  const getEntry = (awb: string) => {
    return entries.find(entry => entry.awb.toLowerCase() === awb.toLowerCase());
  };

  const addStatusUpdate = (awb: string, update: TrackingUpdate) => {
    setEntries(prev => prev.map(entry => {
      if (entry.awb === awb) {
        return {
          ...entry,
          currentStatus: update.status,
          updates: [...entry.updates, update]
        };
      }
      return entry;
    }));
  };

  return (
    <TrackingContext.Provider value={{ entries, addEntry, updateEntry, deleteEntry, getEntry, addStatusUpdate }}>
      {children}
    </TrackingContext.Provider>
  );
}

export function useTracking() {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error('useTracking must be used within TrackingProvider');
  }
  return context;
}
