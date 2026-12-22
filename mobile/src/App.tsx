import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { supabase, checkAuth } from './lib/supabase';
import { Sparkles } from 'lucide-react-native';

// Import screens
import DashboardScreen from './screens/DashboardScreen';
import AdsListScreen from './screens/AdsListScreen';
import WhatsAppInboxScreen from './screens/WhatsAppInboxScreen';

import { useTranslation } from 'react-i18next';
import './i18n';

// Simple icon components
const Icons = {
  Dashboard: () => <Text style={styles.tabIcon}>📊</Text>,
  Ads: () => <Text style={styles.tabIcon}>📢</Text>,
  WhatsApp: () => <Text style={styles.tabIcon}>💬</Text>,
  Products: () => <Text style={styles.tabIcon}>📦</Text>,
  Orders: () => <Text style={styles.tabIcon}>🛒</Text>,
};

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeTabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#fff' },
        headerTintColor: '#6C5CE7',
        headerTitleStyle: { fontWeight: '600' },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#E5E7EB',
          paddingBottom: 8,
          height: 60,
        },
        tabBarActiveTintColor: '#6C5CE7',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: t('nav.dashboard'),
          tabBarIcon: Icons.Dashboard,
        }}
      />
      <Tab.Screen
        name="Ads"
        component={AdsListScreen}
        options={{
          title: t('nav.ads'),
          tabBarIcon: Icons.Ads,
        }}
      />
      <Tab.Screen
        name="WhatsApp"
        component={WhatsAppInboxScreen}
        options={{
          title: t('nav.whatsapp'),
          tabBarIcon: Icons.WhatsApp,
        }}
      />
      <Tab.Screen
        name="Products"
        component={DashboardScreen}
        options={{
          title: t('nav.products'),
          tabBarIcon: Icons.Products,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={DashboardScreen}
        options={{
          title: t('nav.orders'),
          tabBarIcon: Icons.Orders,
        }}
      />
    </Tab.Navigator>
  );
}

function LoadingScreen() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#6C5CE7" />
      <Text style={styles.loadingText}>Loading...</Text>
    </View>
  );
}

function AuthScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Sparkles size={32} color="#6C5CE7" />
        <Text style={styles.appName}>KLIKNIK</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.welcome}>Silakan login untuk melanjutkan</Text>
        <Text style={styles.subtitle}>Aplikasi akan segera hadir</Text>
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.footer}>© 2026 KLIKNIK</Text>
    </SafeAreaView>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  const checkAndSetUser = useCallback(async () => {
    const currentUser = await checkAuth();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    checkAndSetUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [checkAndSetUser]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {user ? (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="HomeTabs" component={HomeTabs} />
        </Stack.Navigator>
      ) : (
        <AuthScreen />
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  loadingContainer: {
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcome: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  loginButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
  },
  tabIcon: {
    fontSize: 20,
  },
});
