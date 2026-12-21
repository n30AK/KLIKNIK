import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { supabase, checkAuth } from './lib/supabase';
import { Sparkles } from 'lucide-react-native';

// Import i18n
import './i18n';

type Screen = 'loading' | 'authenticated' | 'unauthenticated';

export default function App() {
  const [screen, setScreen] = useState<Screen>('loading');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkAuth().then((user) => {
      if (user) {
        setUser(user);
        setScreen('authenticated');
      } else {
        setScreen('unauthenticated');
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        setScreen('authenticated');
      } else {
        setScreen('unauthenticated');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const { t } = useTranslation();

  if (screen === 'loading') {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6C5CE7" />
        <Text style={styles.loadingText}>{t('common.loading')}</Text>
      </View>
    );
  }

  if (screen === 'unauthenticated') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
        <View style={styles.header}>
          <Sparkles size={32} color="#6C5CE7" />
          <Text style={styles.appName}>KLIKNIK</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.tagline}>{t('common.dashboard')}</Text>
          <Text style={styles.subtitle}>Silakan login untuk melanjutkan</Text>
          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginButtonText}>{t('common.login')}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.footer}>© 2026 KLIKNIK</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <View style={styles.header}>
        <Sparkles size={28} color="#6C5CE7" />
        <Text style={styles.appName}>KLIKNIK</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={() => supabase.auth.signOut().then(() => setScreen('unauthenticated'))}>
          <Text style={styles.logoutText}>{t('common.logout')}</Text>
        </TouchableOpacity>
      </View>
      
      {/* Placeholder content */}
      <View style={styles.content}>
        <Text style={styles.welcomeText}>
          Halo, {user?.user_metadata?.full_name || user?.email}!
        </Text>
        <Text style={styles.subtitle}>Selamat datang di KLIKNIK</Text>
        
        {/* Nav tabs placeholder */}
        <View style={styles.tabContainer}>
          {['Dashboard', 'Iklan', 'WA', 'Produk', 'Order'].map((item) => (
            <View key={item} style={styles.tabItem}>
              <Text style={styles.tabText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  tabContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tabItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#F1F1F1',
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#444',
  },
  loginButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    position: 'absolute',
    right: 20,
    top: 20,
  },
  logoutText: {
    color: '#E17055',
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 16,
  },
});
