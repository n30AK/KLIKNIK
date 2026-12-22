import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, RefreshControl } from 'react-native';
import { useTranslation } from 'react-i18next';
import { supabase } from '../lib/supabase';
import { Plus, Search, MessageSquare, Send, Phone, User, Clock } from 'lucide-react-native';

interface Conversation {
  id: string;
  customer_phone: string;
  customer_name: string;
  status: string;
  last_message: any;
  last_message_at: string;
}

export default function WhatsAppInboxScreen() {
  const { t } = useTranslation();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const { data } = await supabase
        .from('conversations')
        .select('*')
        .order('last_message_at', { ascending: false });

      if (data) {
        setConversations(data);
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchConversations();
  };

  const formatPhone = (phone: string) => {
    return phone.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3 $4');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return { bg: '#FDCB6E', text: '#333' };
      case 'active':
        return { bg: '#00CEC9', text: '#fff' };
      case 'closed':
        return { bg: '#00B894', text: '#fff' };
      default:
        return { bg: '#E17055', text: '#fff' };
    }
  };

  const renderConversation = ({ item }: { item: Conversation }) => (
    <TouchableOpacity
      style={[
        styles.conversationItem,
        selectedConversation?.id === item.id && styles.selectedConversation,
      ]}
      onPress={() => setSelectedConversation(item)}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {item.customer_name?.charAt(0) || '?'}
        </Text>
      </View>
      <View style={styles.conversationInfo}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName} numberOfLines={1}>
            {item.customer_name || formatPhone(item.customer_phone)}
          </Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusBadge(item.status).bg }]}>
            <Text style={[styles.statusText, { color: getStatusBadge(item.status).text }]}>
              {item.status}
            </Text>
          </View>
        </View>
        <Text style={styles.conversationLastMessage} numberOfLines={1}>
          {item.last_message?.content || 'Belum ada pesan'}
        </Text>
        <View style={styles.conversationTime}>
          <Clock size={12} color="#999" />
          <Text style={styles.conversationTimeText}>
            {item.last_message_at
              ? new Date(item.last_message_at).toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : '-'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MessageSquare color="#6C5CE7" size={24} />
          <Text style={styles.headerTitle}>{t('whatsapp.inbox')}</Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Plus color="#fff" size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Conversation List */}
        <FlatList
          data={conversations}
          renderItem={renderConversation}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <MessageSquare color="#ccc" size={48} />
              <Text style={styles.emptyText}>Tidak ada percakapan</Text>
            </View>
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#6C5CE7" />
          }
        />
      </View>

      {/* Chat (placeholder - will be replaced with actual chat view) */}
      {selectedConversation && (
        <View style={styles.chatPreview}>
          <View style={styles.chatHeader}>
            <View style={styles.chatAvatar}>
              <Text style={styles.chatAvatarText}>
                {selectedConversation.customer_name?.charAt(0) || '?'}
              </Text>
            </View>
            <View style={styles.chatInfo}>
              <Text style={styles.chatName}>
                {selectedConversation.customer_name || formatPhone(selectedConversation.customer_phone)}
              </Text>
              <Text style={styles.chatPhone}>{selectedConversation.customer_phone}</Text>
            </View>
          </View>
          <Text style={styles.chatHint}>Chat view akan muncul di sini</Text>
        </View>
      )}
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  content: {
    flex: 1,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#fff',
  },
  selectedConversation: {
    backgroundColor: '#6C5CE7/10',
    borderLeftWidth: 3,
    borderLeftColor: '#6C5CE7',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  conversationInfo: {
    flex: 1,
    marginLeft: 12,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  conversationLastMessage: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  conversationTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  conversationTimeText: {
    fontSize: 11,
    color: '#999',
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
  chatPreview: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    padding: 16,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  chatAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatAvatarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  chatInfo: {
    flex: 1,
  },
  chatName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
  chatPhone: {
    fontSize: 12,
    color: '#666',
  },
  chatHint: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
