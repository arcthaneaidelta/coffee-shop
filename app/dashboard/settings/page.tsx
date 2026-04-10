"use client";

import DashboardLayout from '@/components/dashboard/layout';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Wallet, ChevronRight } from 'lucide-react';

const sections = [
  { 
    name: 'Personal Information', 
    icon: User, 
    description: 'Update your display name and contact details used for shipments.' 
  },
  { 
    name: 'Subscriptions & Notifications', 
    icon: Bell, 
    description: 'Manage how we communicate rare drops and brewing guides.' 
  },
  { 
    name: 'Security & Access', 
    icon: Shield, 
    description: 'Update your credentials and manage active sessions.' 
  },
  { 
    name: 'Billing & Payments', 
    icon: Wallet, 
    description: 'Handle your stored payment methods and billing addresses.' 
  },
];

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-12">
        {/* Header */}
        <div className="border-b border-beige pb-12">
          <span className="text-gold font-sans text-xs tracking-[0.4em] uppercase mb-4 block">Preferences</span>
          <h1 className="text-espresso font-serif text-5xl md:text-6xl tracking-tight">Account Settings</h1>
        </div>

        {/* Content */}
        <div className="max-w-4xl space-y-4">
          {sections.map((section, i) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center justify-between p-8 bg-white border border-beige rounded-sm hover:border-gold transition-all cursor-pointer"
              >
                <div className="flex items-center space-x-8">
                  <div className="w-12 h-12 bg-beige/10 rounded-full flex items-center justify-center text-espresso group-hover:text-gold transition-colors">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-espresso font-serif text-xl mb-1">{section.name}</h3>
                    <p className="text-muted-foreground text-sm font-sans max-w-sm">{section.description}</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-muted-foreground group-hover:text-gold group-hover:translate-x-1 transition-all" />
              </motion.div>
            );
          })}
        </div>

        {/* Action Footer */}
        <div className="pt-12 flex flex-col items-start space-y-6">
          <h3 className="text-espresso font-sans text-[10px] uppercase tracking-[0.3em] font-bold">Data Management</h3>
          <p className="text-muted-foreground text-xs leading-loose font-sans max-w-xl">
            At L'Arôme, your digital privacy is as sacred as our roasting technique. You can request a complete archive of your experience data at any time.
          </p>
          <button className="text-red-800 text-[10px] uppercase tracking-widest font-bold border-b border-red-800/20 hover:border-red-800 transition-all pb-1">
            Deactivate Experience Account
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
