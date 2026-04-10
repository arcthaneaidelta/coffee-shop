"use client";

import { motion } from 'framer-motion';
import { 
  User, 
  Package, 
  Heart, 
  CreditCard, 
  Settings, 
  LogOut,
  ChevronRight,
  Coffee
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sidebarLinks = [
  { name: 'Profile', icon: User, href: '/dashboard' },
  { name: 'Orders', icon: Package, href: '/dashboard/orders' },
  { name: 'Favorites', icon: Heart, href: '/dashboard/favorites' },
  { name: 'Subscription', icon: Coffee, href: '/dashboard/subscription' },
  { name: 'Payments', icon: CreditCard, href: '/dashboard/payments' },
  { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-beige p-8 flex flex-col hidden lg:flex">
        <div className="mb-12">
          <Link href="/" className="text-espresso font-serif text-2xl tracking-tighter">
            L'ARÔME
          </Link>
        </div>

        <nav className="flex-1 space-y-2">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={`flex items-center justify-between p-3 rounded-sm group transition-all ${
                  isActive ? 'bg-espresso text-cream' : 'text-muted-foreground hover:bg-beige/30'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <Icon size={18} className={isActive ? 'text-gold' : 'group-hover:text-espresso'} />
                  <span className="font-sans text-sm uppercase tracking-widest">{link.name}</span>
                </div>
                {isActive && <ChevronRight size={14} className="text-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8 border-t border-beige">
          <button className="flex items-center space-x-4 text-muted-foreground hover:text-espresso p-3 w-full transition-colors">
            <LogOut size={18} />
            <span className="font-sans text-sm uppercase tracking-widest">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 lg:p-24 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
