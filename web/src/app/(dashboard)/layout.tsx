'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '@/i18n';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Package,
  ShoppingCart,
  Settings,
  BarChart3,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { Sparkles } from 'lucide-react';

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'common.dashboard' },
  { href: '/ads', icon: Megaphone, label: 'nav.adAccounts' },
  { href: '/whatsapp', icon: MessageSquare, label: 'nav.inbox' },
  { href: '/products', icon: Package, label: 'nav.products' },
  { href: '/orders', icon: ShoppingCart, label: 'nav.orders' },
  { href: '/analytics', icon: BarChart3, label: 'nav.analytics' },
  { href: '/settings', icon: Settings, label: 'nav.settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 bg-white border-r border-gray-200 flex flex-col`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#6C5CE7]" />
              <span className="text-lg font-bold text-gray-900">KLIKNIK</span>
            </div>
          )}
          {!sidebarOpen && (
            <Sparkles className="w-6 h-6 mx-auto text-[#6C5CE7]" />
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto p-1.5 rounded-lg hover:bg-gray-100"
          >
            <ChevronRight className={`w-5 h-5 text-gray-500 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* User */}
        <div className="p-4 border-b border-gray-100">
          {user?.user_metadata?.full_name ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-white font-semibold">
                {user.user_metadata.full_name.charAt(0)}
              </div>
              {sidebarOpen && (
                <div className="overflow-hidden">
                  <p className="text-sm font-medium text-gray-900 truncate">{user.user_metadata.full_name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 mx-auto flex items-center justify-center text-gray-500">
              <Home className="w-5 h-5" />
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#6C5CE7]/10 text-[#6C5CE7]'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-[#6C5CE7]' : ''}`} />
                {sidebarOpen && <span>{t(item.label)}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>{t('common.logout')}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
