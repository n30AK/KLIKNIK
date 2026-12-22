'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import {
  Plus,
  Search,
  Filter,
  ChevronRight,
  Eye,
  EyeOff,
  TrendingUp,
  DollarSign,
  GitBranch,
  ExternalLink,
} from 'lucide-react';

interface AdAccount {
  id: string;
  external_id: string;
  name: string;
  status: string;
  currency: string;
  timezone: string;
}

interface Campaign {
  id: string;
  external_id: string;
  name: string;
  status: string;
  objective: string;
  budget_daily: number;
  budget_lifetime: number;
  start_date: string;
  end_date: string;
  ad_account_id: string;
  optimization_goal: string;
}

interface AdSet {
  id: string;
  campaign_id: string;
  external_id: string;
  name: string;
  status: string;
  budget_daily: number;
  targeting: any;
  excluded_locations: any;
}

export default function AdsPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'accounts' | 'campaigns' | 'ads'>('accounts');
  const [adAccounts, setAdAccounts] = useState<AdAccount[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdAccounts();
  }, []);

  const fetchAdAccounts = async () => {
    try {
      const { data, error } = await supabase
        .from('ad_accounts')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setAdAccounts(data as AdAccount[]);
      }
    } catch (error) {
      console.error('Error fetching ad accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCampaigns = async () => {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setCampaigns(data as Campaign[]);
      }
    } catch (error) {
      console.error('Error fetching campaigns:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-[#00B894] text-white';
      case 'paused':
        return 'bg-[#FDCB6E] text-gray-800';
      case 'disconnected':
      case 'deleted':
        return 'bg-[#E17055] text-white';
      default:
        return 'bg-gray-400 text-white';
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900 mb-4">{t('nav.adAccounts')}</h2>
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
            <Plus className="w-5 h-5" />
            {t('ads.newCampaign')}
          </button>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {['accounts', 'campaigns', 'ads'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-[#6C5CE7]/10 text-[#6C5CE7]'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab === 'accounts' && <GitBranch className="w-5 h-5" />}
              {tab === 'campaigns' && <TrendingUp className="w-5 h-5" />}
              {tab === 'ads' && <Eye className="w-5 h-5" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {(tab === 'campaigns' || tab === 'ads') && (
                <span className="ml-auto text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                  {(tab === 'campaigns' ? campaigns : []).length}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab === 'accounts' && t('ads.title')}
                {activeTab === 'campaigns' && t('campaigns.title')}
                {activeTab === 'ads' && t('ads.title')}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('common.search')}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4" />
                {t('common.settings')}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
                <Plus className="w-4 h-4" />
                {t('ads.newCampaign')}
              </button>
            </div>
          </div>

          {/* Content */}
          {loading ? (
            <div className="flex items-center justify-center h-[calc(100vh-200px)]">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-[#6C5CE7] border-t-transparent"></div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {activeTab === 'accounts' && (
                <>
                  <div className="px-6 py-4 border-b border-gray-100">
                    <p className="text-sm text-gray-500">
                      {adAccounts.length} akun Meta Ads terhubung
                    </p>
                  </div>
                  {adAccounts.length === 0 ? (
                    <div className="p-12 text-center">
                      <GitBranch className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Belum ada akun yang terhubung
                      </h3>
                      <p className="text-gray-500 mb-4">
                        Hubungkan akun Meta Ads Anda untuk memulai iklan.
                      </p>
                      <button className="px-6 py-2.5 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
                        {t('ads.connectAccount')}
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {adAccounts.map((account) => (
                        <div key={account.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-white font-bold">
                                {account.name.charAt(0)}
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900">{account.name}</h3>
                                <p className="text-sm text-gray-500">
                                  ID: {account.external_id}
                                  {account.currency && ` • ${account.currency}`}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span
                                className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(account.status)}`}
                              >
                                {account.status}
                              </span>
                              <ExternalLink className="w-4 h-4 text-gray-400" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {activeTab === 'campaigns' && (
                <>
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                      {campaigns.length} kampanye
                    </p>
                    <button className="text-sm text-[#6C5CE7] font-medium hover:underline">
                      {t('campaigns.new')} →
                    </button>
                  </div>
                  {campaigns.length === 0 ? (
                    <div className="p-12 text-center">
                      <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Belum ada kampanye
                      </h3>
                      <p className="text-gray-500 mb-4">
                        Buat kampanye baru untuk memulai iklan.
                      </p>
                      <button className="px-6 py-2.5 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
                        {t('campaigns.new')}
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {campaigns
                        .filter((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((campaign) => (
                          <div key={campaign.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                                  <TrendingUp className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                  <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                    <span>{campaign.objective}</span>
                                    {campaign.budget_daily && (
                                      <span className="flex items-center gap-1">
                                        <DollarSign className="w-3 h-3" />
                                        {campaign.budget_daily.toLocaleString('id-ID')} / hari
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}
                                >
                                  {campaign.status}
                                </span>
                                <ChevronRight className="w-4 h-4 text-gray-400" />
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </>
              )}

              {activeTab === 'ads' && (
                <div className="p-12 text-center">
                  <Eye className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Halaman Iklan
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Kelola iklan Anda dari sini.
                  </p>
                  <button className="px-6 py-2.5 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors">
                    {t('ads.newAd')}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
