import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useTranslation } from 'react-i18next';
import { supabase } from '../lib/supabase';
import { BarChart3, DollarSign, MessageSquare, ShoppingCart, TrendingUp, TrendingDown } from 'lucide-react-native';

interface DashboardStats {
  totalSpend: number;
  totalClicks: number;
  totalConversations: number;
  totalOrders: number;
  totalRevenue: number;
}

export default function DashboardScreen() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<DashboardStats>({
    totalSpend: 0,
    totalClicks: 0,
    totalConversations: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const [adMetricsResult, conversationsResult, ordersResult] = await Promise.all([
        supabase.from('ad_metrics').select('spend, clicks').eq('date', today),
        supabase.from('conversations').select('status'),
        supabase.from('orders').select('total_amount, created_at').eq('created_at', today),
      ]);

      const adMetrics = adMetricsResult.data || [];
      const conversations = conversationsResult.data || [];
      const orders = ordersResult.data || [];

      const totalSpend = adMetrics.reduce((sum, m) => sum + (Number(m.spend) || 0), 0);
      const totalClicks = adMetrics.reduce((sum, m) => sum + (Number(m.clicks) || 0), 0);
      const totalConversations = conversations.filter(c => c.status === 'new' || c.status === 'active').length;
      const totalOrders = orders.length;
      const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0);

      setStats({ totalSpend, totalClicks, totalConversations, totalOrders, totalRevenue });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}rb`;
    }
    return value.toString();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchStats} tintColor="#6C5CE7" />
        }
      >
        {/* Header Stats */}
        <View style={styles.headerStats}>
          <View style={styles.statCard}>
            <BarChart3 size={24} color="#6C5CE7" />
            <Text style={styles.statLabel}>{t('dashboard.title')}</Text>
            <Text style={styles.statValue}>{formatCurrency(stats.totalRevenue)}</Text>
          </View>
          <View style={[styles.statCard, styles.statCardSmall]}>
            <MessageSquare size={20} color="#00CEC9" />
            <Text style={styles.statLabelSmall}>Chat</Text>
            <Text style={styles.statValueSmall}>{stats.totalConversations}</Text>
          </View>
          <View style={[styles.statCard, styles.statCardSmall]}>
            <ShoppingCart size={20} color="#00B894" />
            <Text style={styles.statLabelSmall}>Order</Text>
            <Text style={styles.statValueSmall}>{stats.totalOrders}</Text>
          </View>
        </View>

        {/* Quick Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ringkasan</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Total Pesanan</Text>
              <Text style={styles.infoValue}>{stats.totalOrders}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Total Pendapatan</Text>
              <Text style={[styles.infoValue, styles.positive]}>{formatCurrency(stats.totalRevenue)}</Text>
            </View>
          </View>
        </View>

        {/* Ads Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Iklan</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Total Klik</Text>
              <Text style={styles.infoValue}>{stats.totalClicks}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Total Spend</Text>
              <Text style={[styles.infoValue, styles.warning]}>{formatCurrency(stats.totalSpend)}</Text>
            </View>
          </View>
        </View>

        {/* Empty State */}
        {stats.totalOrders === 0 && stats.totalConversations === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Belum ada data hari ini</Text>
            <Text style={styles.emptySubtext}>Mulai eksekusi iklan dan chat untuk melihat statistik</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    padding: 16,
  },
  headerStats: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statCardSmall: {
    flex: 0.5,
  },
  statLabel: {
    flex: 1,
    fontSize: 14,
    color: '#666',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C5CE7',
  },
  statLabelSmall: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  statValueSmall: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  positive: {
    color: '#00B894',
  },
  warning: {
    color: '#FDCB6E',
  },
  emptyState: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});
