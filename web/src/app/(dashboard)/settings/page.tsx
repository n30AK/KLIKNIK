'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import {
  Settings,
  User,
  Building,
  Globe,
  Bell,
  Shield,
  Link,
  Plus,
  Trash2,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';

interface OrganizationSettings {
  name: string;
  slug: string;
  currency: string;
  timezone: string;
  language: string;
}

interface ExcludedRegion {
  id: string;
  country: string;
  province: string;
  reason: string;
}

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const [settings, setSettings] = useState<OrganizationSettings>({
    name: '',
    slug: '',
    currency: 'IDR',
    timezone: 'Asia/Jakarta',
    language: 'id',
  });
  const [excludedRegions, setExcludedRegions] = useState<ExcludedRegion[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
    fetchExcludedRegions();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await supabase.auth.getUser();
      const user = data?.user;
      if (user?.user_metadata?.organization_settings) {
        setSettings(user.user_metadata.organization_settings);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchExcludedRegions = async () => {
    try {
      const { data, error } = await supabase
        .from('excluded_regions')
        .select('*')
        .eq('is_excluded', true);

      if (!error && data) {
        setExcludedRegions(data as ExcludedRegion[]);
      }
    } catch (error) {
      console.error('Error fetching excluded regions:', error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          organization_settings: settings,
        },
      });

      if (error) {
        console.error('Error saving settings:', error);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleAddRegion = async () => {
    // Would open modal to add region
  };

  const handleRemoveRegion = async (regionId: string) => {
    try {
      const { error } = await supabase
        .from('excluded_regions')
        .update({ is_excluded: false })
        .eq('id', regionId);

      if (!error) {
        fetchExcludedRegions();
      }
    } catch (error) {
      console.error('Error removing region:', error);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('settings.title')}</h1>
          <p className="text-gray-500 mt-1">Atur preferensi aplikasi dan integrasi</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Organization Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Organization Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Building className="w-5 h-5 text-[#6C5CE7]" />
              <h2 className="font-semibold text-gray-900">{t('settings.organization')}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('settings.name')}
                </label>
                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('settings.slug')}
                </label>
                <input
                  type="text"
                  value={settings.slug}
                  onChange={(e) => setSettings({ ...settings, slug: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('settings.currency')}
                </label>
                <select
                  value={settings.currency}
                  onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
                >
                  <option value="IDR">IDR - Rupiah</option>
                  <option value="USD">USD - Dolar</option>
                  <option value="MYR">MYR - Ringgit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('settings.timezone')}
                </label>
                <select
                  value={settings.timezone}
                  onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] outline-none"
                >
                  <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                  <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
                  <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2 bg-[#6C5CE7] text-white rounded-lg font-medium hover:bg-[#5A4BD1] transition-colors disabled:opacity-50"
              >
                {saving ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                    {t('common.save')}
                  </span>
                ) : (
                  t('common.save')
                )}
              </button>
            </div>
          </div>

          {/* Language */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-5 h-5 text-[#6C5CE7]" />
              <h2 className="font-semibold text-gray-900">{t('settings.language')}</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[
                { code: 'id', name: 'Indonesia', flag: '🇮🇩' },
                { code: 'en', name: 'English', flag: '🇬🇧' },
                { code: 'ja', name: '日本語', flag: '🇯🇵' },
                { code: 'ko', name: '한국어', flag: '🇰🇷' },
                { code: 'zh', name: '中文', flag: '🇨🇳' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setSettings({ ...settings, language: lang.code });
                    i18n.changeLanguage(lang.code);
                  }}
                  className={`p-4 border rounded-lg text-center transition-colors ${
                    settings.language === lang.code
                      ? 'border-[#6C5CE7] bg-[#6C5CE7]/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <p className="text-sm font-medium text-gray-900 mt-1">{lang.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Excluded Regions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#6C5CE7]" />
                <h2 className="font-semibold text-gray-900">{t('excludedRegions.title')}</h2>
              </div>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-[#6C5CE7] text-white rounded-lg text-sm font-medium hover:bg-[#5A4BD1] transition-colors">
                <Plus className="w-4 h-4" />
                {t('excludedRegions.addRegion')}
              </button>
            </div>

            <div className="space-y-3">
              {excludedRegions.length === 0 ? (
                <p className="text-gray-500 text-sm">Tidak ada daerah yang tereksklusi</p>
              ) : (
                excludedRegions.map((region) => (
                  <div key={region.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                        <Shield className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{region.province}</p>
                        <p className="text-xs text-gray-500">{region.reason}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveRegion(region.id)}
                      className="p-1.5 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Integrations */}
        <div className="space-y-6">
          {/* Meta Ads */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Link className="w-5 h-5 text-[#6C5CE7]" />
              <h2 className="font-semibold text-gray-900">Meta Ads</h2>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium ml-auto">
                Connect
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Facebook Page</p>
                    <p className="text-xs text-gray-500">Belum terhubung</p>
                  </div>
                </div>
              </div>
              <button className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-gray-500 text-sm hover:border-[#6C5CE7] hover:text-[#6C5CE7] transition-colors">
                Hubungkan Facebook Page
              </button>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="w-5 h-5 text-[#6C5CE7]" />
              <h2 className="font-semibold text-gray-900">WhatsApp Business</h2>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium ml-auto">
                Connect
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white">
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M17.472 14.219c-.81-1.45-2.43-2.25-4.309-2.25-3.205 0-5.39 2.587-5.39 6.534 0 2.677 1.408 4.938 2.842 6.164-.117-.037-.24-.063-.366-.081-1.207-.22-2.352-.336-3.515-.341-1.637.016-2.837 1.152-2.837 2.789 0 1.596 1.042 2.758 2.645 2.758.806 0 1.464-.253 1.96-.653.222.43.499.81.831 1.124.566.531 1.278.902 2.062.928.839.027 1.258-.432 1.258-.968 0-.353-.227-.648-.541-.769-.431-.167-.92-.147-1.4-.078.546.277 1.044.584 1.477.934.488-.439.963-.696 1.457-.696.494 0 .992.22 1.492.596.516.413.848 1.026.848 1.624 0 .832-.589 1.526-1.3 1.792.062-.184.112-.37.152-.555.338-.776.552-1.564.552-2.361 0-.806-.325-1.483-.903-1.9-.815-.515-1.737-.648-2.854-.336-.43.122-.86.26-1.29.394.564-.15 1.142-.322 1.716-.526-.605-.262-1.074-.69-1.386-1.22-.121-.168-.148-.337-.121-.51 0-.528.44-.919 1.048-1.095.32-.09.647-.144.974-.144.47 0 .938.135 1.384.42.612.389 1.01.973 1.01 1.692 0 .772-.412 1.422-1.044 1.818-.51.318-1.274.473-2.165.473-1.69 0-3.128-1.118-3.947-2.943-.183.17-.38.33-.589.474-1.038.715-2.603.942-4.074.566-1.085-.287-2.071-.986-2.864-1.91-.982-1.11-1.476-2.553-1.476-4.09 0-2.322 1.546-4.244 3.799-4.244.822 0 1.613.208 2.332.616-1.102-.24-2.04-.693-2.722-1.32-.817-.747-1.297-1.767-1.297-2.926 0-1.814 1.245-3.343 3.051-3.343.564 0 1.118.15 1.63.453z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">WhatsApp Business</p>
                    <p className="text-xs text-gray-500">Belum terhubung</p>
                  </div>
                </div>
              </div>
              <button className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-gray-500 text-sm hover:border-[#6C5CE7] hover:text-[#6C5CE7] transition-colors">
                Hubungkan WhatsApp
              </button>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-[#6C5CE7]" />
              <h2 className="font-semibold text-gray-900">Keamanan</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-500">Aktif</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Bell className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Notifikasi Email</p>
                    <p className="text-xs text-gray-500">Aktif</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-9 h-5 bg-[#6C5CE7] rounded-full peer peer-checked:bg-[#6C5CE7] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
