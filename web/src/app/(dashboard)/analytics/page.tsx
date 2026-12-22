'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  MousePointerClick,
  MessageSquare,
  ShoppingCart,
  Calendar,
  Filter,
} from 'lucide-react';

interface AnalyticsData {
  spend: { date: string; value: number }[];
  clicks: { date: string; value: number }[];
  impressions: { date: string; value: number }[];
  conversions: { date: string; value: number }[];
  revenue: { date: string; value: number }[];
}

export default function AnalyticsPage() {
  const { t } = useTranslation();
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    spend: [],
    clicks: [],
    impressions: [],
    conversions: [],
    revenue: [],
  });
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('7d');

  useEffect(() => {
    fetchAnalytics();
  }, [period]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      // Fetch ad metrics
      const { data: adMetrics } = await supabase
        .from('ad_metrics')
        .select('date, spend, clicks, impressions')
        .gte('date', startDate.toISOString().split('T')[0])
        .order('date', { ascending: true });

      // Fetch orders
      const { data: orders } = await supabase
        .from('orders')
        .select('created_at, total_amount')
        .gte('created_at', startDate.toISOString());

      // Process data
      const spendMap: Record<string, number> = {};
      const clicksMap: Record<string, number> = {};
      const impressionsMap: Record<string, number> = {};

      (adMetrics || []).forEach((m) => {
        const date = m.date;
        spendMap[date] = (spendMap[date] || 0) + (Number(m.spend) || 0);
        clicksMap[date] = (clicksMap[date] || 0) + (Number(m.clicks) || 0);
        impressionsMap[date] = (impressionsMap[date] || 0) + (Number(m.impressions) || 0);
      });

      const revenueMap: Record<string, number> = {};
      (orders || []).forEach((o) => {
        const date = new Date(o.created_at || Date.now()).toISOString().split("T")[0];
        revenueMap[date] = (revenueMap[date] || 0) + (Number(o.total_amount) || 0);
      });

      // Generate daily data
      const spend: { date: string; value: number }[] = [];
      const clicks: { date: string; value: number }[] = [];
      const impressions: { date: string; value: number }[] = [];
      const revenue: { date: string; value: number }[] = [];

      for (let i = 0; i <= days; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];
        const dayName = date.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' });

        spend.push({ date: dateStr, value: spendMap[dateStr] || 0 });
        clicks.push({ date: dateStr, value: clicksMap[dateStr] || 0 });
        impressions.push({ date: dateStr, value: impressionsMap[dateStr] || 0 });
        revenue.push({ date: dateStr, value: revenueMap[dateStr] || 0 });
      }

      setAnalytics({ spend, clicks, impressions, conversions: [], revenue });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `Rp ${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `Rp ${(value / 1000).toFixed(0)}rb`;
    }
    return `Rp ${value}`;
  };

  const maxSpend = Math.max(...analytics.spend.map((s) => s.value), 1);
  const maxClicks = Math.max(...analytics.clicks.map((c) => c.value), 1);

  const BarChart = ({
    data,
    color,
    label,
    format = 'currency',
  }: {
    data: { date: string; value: number }[];
    color: string;
    label: string;
    format?: 'currency' | 'number';
  }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{label}</h3>
        <span className="text-sm text-gray-500">
          {period === '7d' ? '7 hari' : period === '30d' ? '30 hari' : '90 hari'}
        </span>
      </div>
      <div className="h-48 flex items-end gap-1">
        {data.map((item, index) => {
          const height = format === 'currency'
            ? (item.value / maxSpend) * 100
            : (item.value / maxClicks) * 100;
          return (
            <div
              key={index}
              className="flex-1 flex flex-col items-center justify-end h-full relative"
            >
              <div
                className={`w-full rounded-t transition-all hover:opacity-80 ${color}`}
                style={{ height: `${Math.max(height, 2)}%` }}
              >
                {height > 20 && (
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 whitespace-nowrap">
                    {format === 'currency' ? formatCurrency(item.value) : item.value.toLocaleString()}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-400 mt-2 truncate w-full text-center">
                {item.date.split('T')[0].slice(8)}/{item.date.split('T')[0].slice(5, 7)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  const StatCard = ({
    icon: Icon,
    label,
    value,
    change,
    format = 'currency',
  }: {
    icon: any;
    label: string;
    value: number;
    change?: number;
    format?: 'currency' | 'number';
  }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2.5 bg-gray-100 rounded-lg">
          <Icon className="w-5 h-5 text-gray-600" />
        </div>
        {change !== undefined && (
          <span className={`flex items-center gap-1 text-sm ${change >= 0 ? 'text-[#00B894]' : 'text-[#E17055]'}`}>
            {change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change >= 0 ? '+' : ''}{change.toFixed(1)}%
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">
        {format === 'currency' ? formatCurrency(value) : value.toLocaleString()}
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

  const totalSpend = analytics.spend.reduce((sum, s) => sum + s.value, 0);
  const totalClicks = analytics.clicks.reduce((sum, c) => sum + c.value, 0);
  const totalRevenue = analytics.revenue.reduce((sum, r) => sum + r.value, 0);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('analytics.title')}</h1>
          <p className="text-gray-500 mt-1">
            Analitik performa selama {period === '7d' ? '7 hari terakhir' : period === '30d' ? '30 hari terakhir' : '90 hari terakhir'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['7d', '30d', '90d'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                period === p
                  ? 'bg-[#6C5CE7] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {p === '7d' ? '7 Hari' : p === '30d' ? '30 Hari' : '90 Hari'}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          icon={DollarSign}
          label={t('dashboard.totalSpend')}
          value={totalSpend}
          change={5.2}
        />
        <StatCard
          icon={MousePointerClick}
          label={t('dashboard.totalClicks')}
          value={totalClicks}
          change={-2.1}
          format="number"
        />
        <StatCard
          icon={ShoppingCart}
          label={t('dashboard.totalRevenue')}
          value={totalRevenue}
          change={12.5}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChart
          data={analytics.spend}
          color="bg-[#6C5CE7]"
          label={t('analytics.spendChart')}
        />
        <BarChart
          data={analytics.clicks}
          color="bg-[#00CEC9]"
          label={t('analytics.clicksChart')}
          format="number"
        />
      </div>

      {/* Insights */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-[#6C5CE7]/10 to-[#A29BFE]/10 rounded-xl p-6 border border-[#6C5CE7]/20">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#6C5CE7]" />
            {t('analytics.insights')}
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#6C5CE7]/20 flex items-center justify-center mt-0.5">
                <TrendingUp className="w-3 h-3 text-[#6C5CE7]" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Pendapatan meningkat</p>
                <p className="text-xs text-gray-500">Total revenue naik 12.5% dari periode sebelumnya</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#00CEC9]/20 flex items-center justify-center mt-0.5">
                <TrendingDown className="w-3 h-3 text-[#00CEC9]" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Klik menurun</p>
                <p className="text-xs text-gray-500">Total klik turun 2.1% dari periode sebelumnya</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#FDCB6E]/20 flex items-center justify-center mt-0.5">
                <MessageSquare className="w-3 h-3 text-[#FDCB6E]" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Conversion rate stabil</p>
                <p className="text-xs text-gray-500">Rate konversi tetap di angka 2.5%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-500" />
            {t('analytics.topPerformingAds')}
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-white text-xs font-bold">
                  JTW
                </div>
                <div>
                  <p className="font-medium text-gray-900">Jam Tangan Wanita</p>
                  <p className="text-xs text-gray-500">Campaign: Summer Sale</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#00B894]">12 order</p>
                <p className="text-xs text-gray-500">45 klik</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00CEC9] to-[#00B894] flex items-center justify-center text-white text-xs font-bold">
                  ACC
                </div>
                <div>
                  <p className="font-medium text-gray-900">Aksesoris Jaket</p>
                  <p className="text-xs text-gray-500">Campaign: Fall Collection</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#00B894]">8 order</p>
                <p className="text-xs text-gray-500">32 klik</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
