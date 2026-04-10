"use client";

import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Package, 
  Users, 
  Settings, 
  Plus, 
  Search,
  MoreVertical,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';

const stats = [
  { name: 'Monthly Revenue', value: '$124,500', change: '+12%', icon: BarChart3 },
  { name: 'Active Orders', value: '842', change: '+5%', icon: Package },
  { name: 'New Customers', value: '156', change: '+24%', icon: Users },
];

const recentOrders = [
  { id: '#ORD-7281', customer: 'James Harrison', product: 'Ethiopia Yirgacheffe', total: '$28', status: 'Processing' },
  { id: '#ORD-7280', customer: 'Sarah Miller', product: 'L’Arôme Signature', total: '$72', status: 'Shipped' },
  { id: '#ORD-7279', customer: 'Robert Chen', product: 'Kyoto Cold Brew', total: '$34', status: 'Delivered' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-espresso text-cream p-8 hidden lg:flex flex-col">
        <h2 className="font-serif text-2xl tracking-tighter mb-12 uppercase">Admin</h2>
        <nav className="flex-1 space-y-4">
          {[
            { name: 'Analytics', icon: BarChart3 },
            { name: 'Inventory', icon: Package },
            { name: 'Customers', icon: Users },
            { name: 'Settings', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.name} className="flex items-center space-x-4 w-full p-3 hover:bg-white/10 rounded-sm transition-all text-sm uppercase tracking-widest opacity-60 hover:opacity-100">
                <Icon size={18} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="container mx-auto space-y-12">
          {/* Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-espresso font-serif text-4xl mb-2">Commerce Overview</h1>
              <p className="text-muted-foreground font-sans text-sm">Real-time performance of L'Arôme Digital Ecosystem.</p>
            </div>
            <button className="bg-espresso text-cream px-6 py-3 flex items-center space-x-2 text-xs uppercase tracking-widest rounded-sm">
              <Plus size={16} />
              <span>Add Product</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.name} className="bg-white p-8 rounded-sm border border-zinc-200">
                  <div className="flex justify-between items-start mb-4">
                    <Icon size={20} className="text-espresso opacity-40" />
                    <span className="flex items-center space-x-1 text-green-600 text-[10px] uppercase font-bold">
                      <TrendingUp size={10} />
                      <span>{stat.change}</span>
                    </span>
                  </div>
                  <div className="text-3xl font-serif text-espresso mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">{stat.name}</div>
                </div>
              );
            })}
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white border border-zinc-200 rounded-sm overflow-hidden">
            <div className="p-8 border-b border-zinc-100 flex justify-between items-center">
              <h3 className="text-espresso font-sans text-xs uppercase tracking-[0.3em]">Recent Orders</h3>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="text" placeholder="Search orders..." className="pl-10 pr-4 py-2 border border-zinc-100 text-xs font-sans outline-none focus:border-gold w-64" />
              </div>
            </div>
            <table className="w-full text-left">
              <thead className="bg-zinc-50 border-b border-zinc-100 uppercase text-[10px] tracking-widest text-muted-foreground">
                <tr>
                  <th className="px-8 py-4 font-medium">Order ID</th>
                  <th className="px-8 py-4 font-medium">Customer</th>
                  <th className="px-8 py-4 font-medium">Product</th>
                  <th className="px-8 py-4 font-medium">Total</th>
                  <th className="px-8 py-4 font-medium">Status</th>
                  <th className="px-8 py-4 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-50 transition-colors group">
                    <td className="px-8 py-6 text-xs font-medium text-espresso">{order.id}</td>
                    <td className="px-8 py-6 text-xs text-zinc-600 font-sans">{order.customer}</td>
                    <td className="px-8 py-6 text-xs text-zinc-600 font-sans">{order.product}</td>
                    <td className="px-8 py-6 text-xs font-medium text-espresso">{order.total}</td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full bg-zinc-100 text-zinc-600">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-espresso"><MoreVertical size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-8 border-t border-zinc-100 text-center">
              <button className="text-[10px] text-gold uppercase tracking-widest font-bold hover:underline">View All Experience Data</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
