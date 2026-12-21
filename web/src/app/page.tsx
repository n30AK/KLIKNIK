'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import { Users, Shield, BarChart3, MessageSquare, Zap, ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  const { t, i18n } = useTranslation();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const features = [
    {
      icon: Zap,
      title: t('dashboard.title'),
      desc: 'Pantau performa iklan, WA, dan order dalam satu dashboard.',
    },
    {
      icon: MessageSquare,
      title: t('whatsapp.autoReplyRules'),
      desc: 'Auto-reply otomatis untuk meningkatkan konversi chat ke order.',
    },
    {
      icon: BarChart3,
      title: 'Analisis Mendalam',
      desc: 'Metrik lengkap: CTR, CPC, conversion rate, closing rate.',
    },
    {
      icon: Shield,
      title: 'Multi-Tenant & Aman',
      desc: 'Data terpisah per organisasi dengan RLS PostgreSQL.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-[#6C5CE7]" />
              <span className="text-xl font-bold text-gray-900">KLIKNIK</span>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <span className="text-sm text-gray-600 hidden sm:block">
                    Halo, {user.user_metadata?.full_name || user.email}
                  </span>
                  <button className="px-4 py-2 text-sm font-medium text-white bg-[#6C5CE7] rounded-lg hover:bg-[#5A4BD1] transition-colors">
                    {t('common.dashboard')}
                  </button>
                  <button
                    onClick={() => supabase.auth.signOut()}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    {t('common.logout')}
                  </button>
                </>
              ) : (
                <>
                  <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    {t('common.login')}
                  </button>
                  <button className="px-4 py-2 text-sm font-medium text-white bg-[#6C5CE7] rounded-lg hover:bg-[#5A4BD1] transition-colors">
                    {t('common.signup')}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#6C5CE7]/10 text-[#6C5CE7] text-sm font-medium rounded-full mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            Platform Marketing & WA Automation
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6 animate-fade-in">
            {t('common.tagline')}
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto animate-fade-in">
            Solusi lengkap untuk penjual online: Meta Ads + WhatsApp Closing + Product Sourcing.
            Tingkatkan konversi dari klik ke order.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
            {user ? (
              <button className="px-8 py-4 text-base font-semibold text-white bg-[#6C5CE7] rounded-xl hover:bg-[#5A4BD1] transition-all hover:shadow-lg hover:shadow-[#6C5CE7]/25">
                {t('nav.overview')} <ArrowRight className="inline w-5 h-5 ml-2" />
              </button>
            ) : (
              <>
                <button className="px-8 py-4 text-base font-semibold text-white bg-[#6C5CE7] rounded-xl hover:bg-[#5A4BD1] transition-all hover:shadow-lg hover:shadow-[#6C5CE7]/25">
                  {t('common.signup')} <ArrowRight className="inline w-5 h-5 ml-2" />
                </button>
                <button className="px-8 py-4 text-base font-semibold text-[#6C5CE7] bg-white border-2 border-[#6C5CE7] rounded-xl hover:bg-[#6C5CE7]/5 transition-all">
                  {t('common.login')}
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Mengapa KLIKNIK?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dibangun khusus untuk memecahkan masalah penjual online yang menggunakan Meta Ads.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-[#6C5CE7]/30 hover:shadow-md transition-all animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 bg-[#6C5CE7]/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-[#6C5CE7]" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-[#6C5CE7]/5">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '19', label: 'Tabel Database' },
              { value: '5', label: 'Bahasa Didukung' },
              { value: '1', label: 'Platform (Web + Mobile)' },
              { value: '100%', label: 'Multi-Tenant Ready' },
            ].map((stat, i) => (
              <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="text-3xl font-extrabold text-[#6C5CE7]">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Siap Memulai?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Hubungkan Meta Ads, WhatsApp Business, dan mulai meningkatkan konversi sekarang.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 text-base font-semibold text-white bg-[#6C5CE7] rounded-xl hover:bg-[#5A4BD1] transition-all hover:shadow-lg">
              {t('onboarding.getStarted')} <ArrowRight className="inline w-5 h-5 ml-2" />
            </button>
            <button className="px-8 py-4 text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all">
              {t('common.settings')}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#6C5CE7]" />
            <span className="text-sm font-semibold text-gray-900">KLIKNIK</span>
          </div>
          <p className="text-sm text-gray-500">
            © 2026 KLIKNIK. Dibuat dengan ❤️ untuk penjual online Indonesia.
          </p>
        </div>
      </footer>
    </div>
  );
}
