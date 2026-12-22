import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { useTranslation } from 'react-i18next';
import { supabase } from '../lib/supabase';
import { Plus, Search, TrendingUp, DollarSign, GitBranch, Eye } from 'lucide-react-native';

interface AdAccount {
  id: string;
  name: string;
  status: string;
}

interface Campaign {
  id: string;
  name: string;
  status: string;
  objective: string;
  budget_daily: number;
}

export default function AdsListScreen() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'accounts' | 'campaigns'>('accounts');
  const [adAccounts, setAdAccounts] = useState<AdAccount[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAdAccounts();
  }, []);

  const fetchAdAccounts = async () => {
    try {
      const { data: accounts } = await supabase.from('ad_accounts').select('*');
      const { data: campaignsData } = await supabase.from('campaigns').select('*');
      setAdAccounts(accounts || []);
      setCampaigns(campaignsData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAdAccounts();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: '#00B894', text: '#fff' };
      case 'paused':
        return { bg: '#FDCB6E', text: '#333' };
      default:
        return { bg: '#E17055', text: '#fff' };
    }
  };

  const renderAccount = ({ item }: { item: AdAccount }) => (
    <TouchableOpacity style={styles.accountCard}>
      <View style={[styles.avatar, { backgroundColor: '#6C5CE7' }]}>
        <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.accountInfo}>
        <Text style={styles.accountName}>{item.name}</Text>
        <Text style={styles.accountMeta}>{item.status}</Text>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: getStatusBadge(item.status).bg }]}>
        <Text style={[styles.statusText, { color: getStatusBadge(item.status).text }]}>
          {item.status}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderCampaign = ({ item }: { item: Campaign }) => (
    <TouchableOpacity style={styles.campaignCard}>
      <View style={styles.campaignIcon}>
        <TrendingUp color="#6C5CE7" size={20} />
      </View>
      <View style={styles.campaignInfo}>
        <Text style={styles.campaignName}>{item.name}</Text>
        <Text style={styles.campaignMeta}>{item.objective}</Text>
      </View>
      <View style={styles.campaignMetaRight}>
        <View style={styles.budgetItem}>
          <DollarSign color="#00CEC9" size={14} />
          <Text style={styles.budgetText}>Rp {item.budget_daily?.toLocaleString()}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusBadge(item.status).bg }]}>
          <Text style={[styles.statusText, { color: getStatusBadge(item.status).text }]}>
            {item.status}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('nav.adAccounts')}</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus color="#fff" size={20} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'accounts' && styles.activeTab]}
          onPress={() => setActiveTab('accounts')}
        >
          <GitBranch color={activeTab === 'accounts' ? '#6C5CE7' : '#999'} size={16} />
          <Text style={[styles.tabText, activeTab === 'accounts' && styles.activeTabText]}>
            Akun
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'campaigns' && styles.activeTab]}
          onPress={() => setActiveTab('campaigns')}
        >
          <TrendingUp color={activeTab === 'campaigns' ? '#6C5CE7' : '#999'} size={16} />
          <Text style={[styles.tabText, activeTab === 'campaigns' && styles.activeTabText]}>
            Kampanye
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#6C5CE7">
        {loading ? (
          <View style={styles.loading}>
            <Text>Loading...</Text>
          </View>
        ) : activeTab === 'accounts' ? (
          <FlatList
            data={adAccounts}
            renderItem={renderAccount}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <GitBranch color="#ccc" size={48} />
                <Text style={styles.emptyText}>Belum ada akun</Text>
              </View>
            }
          />
        ) : (
          <FlatList
            data={campaigns}
            renderItem={renderCampaign}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <TrendingUp color="#ccc" size={48} />
                <Text style={styles.emptyText}>Belum ada kampanye</Text>
              </View>
            }
          />
        )}
      </RefreshControl>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  addButton: {
    width: 36,
    height: 36,
    backgroundColor: '#6C5CE7',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 4,
  },
  activeTab: {
    backgroundColor: '#6C5CE7/10',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeTabText: {
    color: '#6C5CE7',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  accountInfo: {
    flex: 1,
    marginLeft: 12,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  accountMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  campaignCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  campaignIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  campaignInfo: {
    flex: 1,
    marginLeft: 12,
  },
  campaignName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  campaignMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  campaignMetaRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  budgetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  budgetText: {
    fontSize: 12,
    color: '#666',
  },
});
