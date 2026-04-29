/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Milk, 
  MapPin, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  ChevronLeft, 
  Plus, 
  Minus,
  ChefHat,
  Package,
  Activity,
  User,
  Store,
  History
} from 'lucide-react';

// --- Types ---
type UserRole = 'customer' | 'farmer';
type OrderStatus = 'pending' | 'confirmed' | 'out_for_delivery' | 'delivered';

interface Farmer {
  id: string;
  name: string;
  type: 'Cow' | 'Buffalo' | 'A2 Cow';
  price: number;
  available: number; // in liters
  image: string;
  distance: string;
  rating: number;
}

interface Order {
  id: string;
  farmerId: string;
  farmerName: string;
  quantity: number;
  total: number;
  status: OrderStatus;
  timestamp: number;
}

// --- Mock Data ---
const MOCK_FARMERS: Farmer[] = [
  {
    id: 'f1',
    name: 'Prasad Dairy',
    type: 'Cow',
    price: 50,
    available: 30,
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=400&h=400&auto=format&fit=crop',
    distance: '1.2 km',
    rating: 4.8
  },
  {
    id: 'f2',
    name: 'Naresh Farm',
    type: 'Buffalo',
    price: 65,
    available: 45,
    image: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=400&h=400&auto=format&fit=crop',
    distance: '2.5 km',
    rating: 4.5
  },
  {
    id: 'f3',
    name: 'Sri Krishna Organics',
    type: 'A2 Cow',
    price: 85,
    available: 20,
    image: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=400&h=400&auto=format&fit=crop',
    distance: '4.0 km',
    rating: 4.9
  }
];

// --- Main Component ---
export default function FreshMilkApp() {
  const [role, setRole] = useState<UserRole>('customer');
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Stats for Farmer
  const farmerOrders = useMemo(() => orders.filter(o => o.status !== 'delivered'), [orders]);
  const totalRevenue = useMemo(() => orders.reduce((sum, o) => sum + o.total, 0), [orders]);

  const handleBookMilk = () => {
    if (!selectedFarmer) return;

    const newOrder: Order = {
      id: `ord-${Math.random().toString(36).substr(2, 9)}`,
      farmerId: selectedFarmer.id,
      farmerName: selectedFarmer.name,
      quantity,
      total: selectedFarmer.price * quantity,
      status: 'pending',
      timestamp: Date.now(),
    };

    setOrders([newOrder, ...orders]);
    setSelectedFarmer(null);
    setQuantity(1);
    
    // Simulate progression for demo
    setTimeout(() => updateOrderStatus(newOrder.id, 'confirmed'), 3000);
    setTimeout(() => updateOrderStatus(newOrder.id, 'out_for_delivery'), 8000);
    setTimeout(() => updateOrderStatus(newOrder.id, 'delivered'), 15000);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] font-sans text-gray-900 pb-20">
      {/* Header */}
      <header className="bg-emerald-700 text-white pt-12 pb-6 px-6 sticky top-0 z-30 shadow-lg rounded-b-[40px]">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Milk className="w-8 h-8" />
              FreshMilk
            </h1>
            <p className="text-emerald-100 text-sm mt-1 opacity-90">Farm nundi direct fresh milk</p>
          </div>
          
          <div className="flex bg-white/10 p-1 rounded-2xl backdrop-blur-md">
            <button 
              onClick={() => setRole('customer')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${role === 'customer' ? 'bg-white text-emerald-800' : 'text-white hover:bg-white/5'}`}
            >
              Customer
            </button>
            <button 
              onClick={() => setRole('farmer')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${role === 'farmer' ? 'bg-white text-emerald-800' : 'text-white hover:bg-white/5'}`}
            >
              Farmer
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-6 space-y-8">
        <AnimatePresence mode="wait">
          {role === 'customer' ? (
            <motion.div 
              key="customer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Customer Hero / Nearby */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-[32px] p-6 flex items-center justify-between shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-emerald-900">Hi, Prasad! 👋</h2>
                  <div className="flex items-center gap-1 text-emerald-700 text-sm mt-1">
                    <MapPin className="w-4 h-4" />
                    <span>Madhapur, Hyderabad</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-emerald-100">
                  <User className="text-emerald-600" />
                </div>
              </div>

              {/* Farmers List */}
              <section className="space-y-4">
                <h3 className="font-bold text-gray-700 px-1">Nearby Farmers</h3>
                <div className="grid gap-4">
                  {MOCK_FARMERS.map((farmer) => (
                    <motion.div 
                      key={farmer.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-white border-2 border-gray-100 rounded-3xl p-4 shadow-sm group cursor-pointer overflow-hidden relative"
                      onClick={() => setSelectedFarmer(farmer)}
                    >
                      <div className="flex gap-4">
                        <img 
                          src={farmer.image} 
                          alt={farmer.name}
                          className="w-24 h-24 rounded-2xl object-cover shadow-inner"
                        />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between">
                              <h4 className="font-bold text-lg">{farmer.name}</h4>
                              <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded-lg">
                                {farmer.distance}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500 flex items-center gap-1">
                              <ChefHat className="w-3 h-3" />
                              {farmer.type} Milk
                            </p>
                          </div>
                          
                          <div className="flex justify-between items-end">
                            <span className="text-2xl font-black text-gray-900 italic">₹{farmer.price}<span className="text-xs text-gray-400 not-italic">/L</span></span>
                            <button className="bg-emerald-600 text-white px-5 py-2 rounded-xl text-sm font-bold shadow-lg shadow-emerald-200">
                              Book
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Active Orders / Tracking */}
              {orders.length > 0 && (
                <section className="space-y-4">
                  <h3 className="font-bold text-gray-700 px-1 flex items-center gap-2">
                    <History className="w-4 h-4" />
                    Recent Orders
                  </h3>
                  <div className="space-y-3">
                    {orders.slice(0, 3).map((order) => (
                      <div key={order.id} className="bg-white border border-gray-100 rounded-[28px] p-5 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{order.id}</p>
                            <h4 className="font-bold">{order.farmerName}</h4>
                            <p className="text-sm font-semibold text-emerald-600">{order.quantity} Liters • ₹{order.total}</p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'out_for_delivery' ? 'bg-blue-100 text-blue-700' :
                            order.status === 'confirmed' ? 'bg-blue-50 text-emerald-600' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {order.status.replace('_', ' ')}
                          </div>
                        </div>

                        {/* Visual Progress */}
                        <div className="flex justify-between items-center px-2 py-4">
                          <div className={`flex flex-col items-center gap-1 opacity-${order.status !== 'pending' ? '100' : '40'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${order.status !== 'pending' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-400'}`}>
                              <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-bold uppercase">Confirmed</span>
                          </div>
                          <div className={`flex-1 h-0.5 mx-2 bg-emerald-100`} />
                          <div className={`flex flex-col items-center gap-1 opacity-${['out_for_delivery', 'delivered'].includes(order.status) ? '100' : '40'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${['out_for_delivery', 'delivered'].includes(order.status) ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-400'}`}>
                              <Truck className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-bold uppercase">In Transit</span>
                          </div>
                          <div className={`flex-1 h-0.5 mx-2 bg-emerald-100`} />
                          <div className={`flex flex-col items-center gap-1 opacity-${order.status === 'delivered' ? '100' : '30'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${order.status === 'delivered' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                              <Package className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-bold uppercase">Delivered</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="farmer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Farmer Dashboard */}
              <div className="bg-[#151619] text-white rounded-[32px] p-8 shadow-xl">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-2xl font-bold italic tracking-tight">Prasad Dairy</h2>
                    <p className="text-gray-400 text-sm">Farmer Overview</p>
                  </div>
                  <div className="bg-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1 animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    Open
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                    <p className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                      <ShoppingCart className="w-3 h-3" />
                      Live Orders
                    </p>
                    <p className="text-3xl font-black mt-1">{farmerOrders.length}</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                    <p className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                      <Activity className="w-3 h-3" />
                      Availability
                    </p>
                    <p className="text-3xl font-black mt-1 text-emerald-400">30L</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-xs font-bold text-gray-500 uppercase">Today's Revenue</p>
                  <p className="text-3xl font-black italic">₹{totalRevenue}</p>
                </div>
              </div>

              {/* Order Management */}
              <section className="space-y-4">
                <h3 className="font-bold text-gray-700 px-1">Current Orders</h3>
                {farmerOrders.length === 0 ? (
                  <div className="bg-white border-2 border-dashed border-gray-200 rounded-[32px] p-12 text-center">
                    <Clock className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-gray-400 font-bold">No active orders right now</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {farmerOrders.map((order) => (
                      <div key={order.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 font-bold">
                              {order.quantity}L
                            </div>
                            <div>
                              <h4 className="font-bold">Customer #{order.id.slice(-4).toUpperCase()}</h4>
                              <p className="text-xs font-bold text-gray-400">{new Date(order.timestamp).toLocaleTimeString()}</p>
                            </div>
                          </div>
                          <p className="font-black text-lg">₹{order.total}</p>
                        </div>
                        
                        <div className="flex gap-2">
                          <button 
                            disabled={order.status === 'confirmed'}
                            onClick={() => updateOrderStatus(order.id, 'confirmed')}
                            className={`flex-1 py-3 rounded-xl text-xs font-black uppercase transition-all ${order.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'}`}
                          >
                            {order.status === 'confirmed' ? 'Confirmed' : 'Confirm Order'}
                          </button>
                          <button 
                            onClick={() => updateOrderStatus(order.id, 'out_for_delivery')}
                            className="bg-blue-600 text-white p-3 rounded-xl"
                          >
                            <Truck className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Booking Drawer (Overlay) */}
      <AnimatePresence>
        {selectedFarmer && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFarmer(null)}
              className="fixed inset-0 bg-emerald-950/40 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 max-w-2xl mx-auto bg-white rounded-t-[40px] shadow-2xl z-50 p-8 pt-10"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-black italic">{selectedFarmer.name}</h3>
                  <p className="text-emerald-600 font-bold flex items-center gap-1 mt-1 text-sm">
                    <Store className="w-4 h-4" />
                    Fresh {selectedFarmer.type} Milk
                  </p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-2xl font-black">
                  ₹{selectedFarmer.price}/L
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-[28px] border border-gray-100">
                  <p className="text-xs font-black text-gray-400 uppercase text-center mb-4 tracking-widest">Select Quantity</p>
                  <div className="flex justify-center items-center gap-8">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-14 h-14 rounded-2xl border-2 border-emerald-100 flex items-center justify-center text-emerald-600 hover:bg-white transition-colors"
                    >
                      <Minus className="w-6 h-6" />
                    </button>
                    <div className="text-5xl font-black italic w-12 text-center">{quantity}</div>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 hover:bg-emerald-200 transition-colors"
                    >
                      <Plus className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center px-4 py-2">
                  <span className="text-gray-400 font-bold">Total Amount</span>
                  <span className="text-3xl font-black">₹{selectedFarmer.price * quantity}</span>
                </div>

                <button 
                  onClick={handleBookMilk}
                  className="w-full bg-emerald-600 text-white py-5 rounded-[24px] font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all group"
                >
                  Confirm Booking
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Quick Info Bar (Bottom) */}
      {role === 'customer' && !selectedFarmer && orders.some(o => o.status !== 'delivered') && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-6 right-6 max-w-2xl mx-auto bg-[#151619] text-white p-4 rounded-[28px] shadow-2xl z-30 flex justify-between items-center border border-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center animate-pulse">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-500">Active Order</p>
              <p className="text-sm font-bold">Delivery in progress...</p>
            </div>
          </div>
          <button className="bg-white/10 p-2 rounded-xl">
            <ChevronLeft className="w-5 h-5 rotate-180" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
