'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import {
  DollarSign,
  MousePointerClick,
  MessageSquare,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Package,
} from 'lucide-react';

interface DashboardStats {
  totalSpend: number;
  totalClicks: number;
  totalConversations: number;
  totalOrders: number;
  totalRevenue: number;
  conversionRate: number;
  chatToOrderRate: number;
  activeCampaigns: number;
  pendingConversations: number;
}

export default function DashboardPage() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<DashboardStats>({
    totalSpend: 0,
    totalClicks: 0,
    totalConversations: 0,
    totalOrders: 0,
    totalRevenue: 0,
    conversionRate: 0,
    chatToOrderRate: 0,
    activeCampaigns: 0,
    pendingConversations: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        // Get today's date
        const today = new Date().toISOString().split('T')[0];

        // Fetch ad metrics for today
        const { data: adMetrics } = await supabase
          .from('ad_metrics')
          .select('spend, clicks, impressions')
          .eq('date', today);

        // Fetch conversations
        const { data: conversations } = await supabase
          .from('conversations')
          .select('status')
          .eq('wa_agent_id', '(SELECT id FROM wa_agents WHERE organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid()))');

        // Fetch orders
        const { data: orders } = await supabase
          .from('orders')
          .select('total_amount, created_at')
          .eq('created_at', today);

        // Calculate stats
        const totalSpend = (adMetrics || []).reduce((sum, m) => sum + (Number(m.spend) || 0), 0);
        const totalClicks = (adMetrics || []).reduce((sum, m) => sum + (Number(m.clicks) || 0), 0);
        const totalConversations = (conversations || []).filter(c => c.status === 'new' || c.status === 'active').length;
        const totalOrders = (orders || []).length;
        const totalRevenue = (orders || []).reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0);
        const activeCampaigns = 0; // Would need to fetch campaigns
        const pendingConversations = (conversations || []).filter(c => c.status === 'new').length;

        setStats({
          totalSpend,
          totalClicks,
          totalConversations,
          totalOrders,
          totalRevenue,
          conversionRate: totalClicks > 0 ? (totalOrders / totalClicks) * 100 : 0,
          chatToOrderRate: totalConversations > 0 ? (totalOrders / totalConversations) * 100 : 0,
          activeCampaigns,
          pendingConversations,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  const StatCard = ({
    icon: Icon,
    label,
    value,
    format = 'number',
    color,
    suffix,
  }: {
    icon: any;
    label: string;
    value: number;
    format?: 'number' | 'currency' | 'percent';
    color?: string;
    suffix?: string;
  }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-sm transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2.5 rounded-lg ${color || 'bg-gray-100'}`}>
          <Icon className={`w-5 h-5 ${color === 'bg-[#6C5CE7]/10' ? 'text-[#6C5CE7]' : 'text-gray-600'}`} />
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">
        {format === 'currency' ? formatCurrency(value) : format === 'percent' ? formatPercent(value) : value.toLocaleString()}
        {suffix && <span className="text-sm font-normal text-gray-500 ml-1">{suffix}</span>}
      </p>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-[#6C5CE7] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.title')}</h1>
          <p className="text-gray-500 mt-1">Ringkasan performa hari ini</p>
        </div>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={DollarSign}
          label={t('dashboard.totalSpend')}
          value={stats.totalSpend}
          format="currency"
          color="bg-[#E17055]/10"
        />
        <StatCard
          icon={MousePointerClick}
          label={t('dashboard.totalClicks')}
          value={stats.totalClicks}
          format="number"
          color="bg-[#00CEC9]/10"
          suffix="klik"
        />
        <StatCard
          icon={MessageSquare}
          label={t('dashboard.totalConversations')}
          value={stats.totalConversations}
          format="number"
          color="bg-[#6C5CE7]/10"
          suffix="chat"
        />
        <StatCard
          icon={ShoppingCart}
          label={t('dashboard.totalOrders')}
          value={stats.totalOrders}
          format="number"
          color="bg-[#00B894]/10"
          suffix="order"
        />
      </div>

      {/* Revenue & Conversion */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-[#6C5CE7]/10 to-[#A29BFE]/10 rounded-xl p-6 border border-[#6C5CE7]/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-[#6C5CE7] rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-600">{t('dashboard.totalRevenue')}</span>
          </div>
          <p className="text-3xl font-bold text-[#6C5CE7]">{formatCurrency(stats.totalRevenue)}</p>
          <p className="text-sm text-gray-500 mt-1">
            {stats.totalOrders > 0 ? `${Math.round(stats.totalRevenue / stats.totalOrders)} / order` : '-'}
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-[#00CEC9]/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-[#00CEC9]" />
            </div>
            <span className="text-sm font-medium text-gray-600">{t('dashboard.conversionRate')}</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{formatPercent(stats.conversionRate)}</p>
          <p className="text-sm text-gray-500 mt-1">klik → order</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-[#A29BFE]/10 rounded-lg">
              <MessageSquare className="w-5 h-5 text-[#A29BFE]" />
            </div>
            <span className="text-sm font-medium text-gray-600">{t('dashboard.chatToOrderRate')}</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{formatPercent(stats.chatToOrderRate)}</p>
          <p className="text-sm text-gray-500 mt-1">chat → order</p>
        </div>
      </div>

      {/* Pending Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">{t('dashboard.pendingConversations')}</h3>
            <AlertTriangle className="w-5 h-5 text-[#FDCB6E]" />
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-[#FDCB6E]">{stats.pendingConversations}</p>
            <p className="text-sm text-gray-500 mt-1">Perlu ditanggapi</p>
            {stats.pendingConversations > 0 && (
              <Link
                href="/whatsapp"
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#6C5CE7] text-white rounded-lg text-sm font-medium hover:bg-[#5A4BD1] transition-colors"
              >
                Buka Inbox <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">{t('dashboard.activeCampaigns')}</h3>
            <CheckCircle2 className="w-5 h-5 text-[#00B894]" />
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold text-[#00B894]">{stats.activeCampaigns}</p>
            <p className="text-sm text-gray-500 mt-1">Kampanye aktif</p>
            {stats.activeCampaigns > 0 && (
              <Link
                href="/ads"
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#6C5CE7] text-white rounded-lg text-sm font-medium hover:bg-[#5A4BD1] transition-colors"
              >
                Kelola Iklan <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {stats.totalOrders === 0 && stats.totalConversations === 0 && (
        <div className="mt-8 bg-white rounded-xl border border-gray-200 p-8 text-center">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum ada data hari ini</h3>
          <p className="text-gray-500 mb-4">Mulai eksekusi iklan dan chat untuk melihat statistik di sini.</p>
        </div>
      )}
    </div>
  );
}
