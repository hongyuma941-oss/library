import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Text, Icon, Badge } from 'react-native-paper';
import { useBorrowStore } from '../../store/borrowStore';

const NotificationScreen = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const {
    getNotifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useBorrowStore();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getNotifications();
    if (res.code === 200) {
      setNotifications(res.data.list);
      setUnreadCount(res.data.unread_count);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleMarkRead = async (id, isRead) => {
    if (isRead) return;
    const res = await markNotificationRead(id);
    if (res.code === 200) {
      loadData();
    }
  };

  const handleMarkAllRead = async () => {
    const res = await markAllNotificationsRead();
    if (res.code === 200) {
      loadData();
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'arrival':
        return { icon: 'book-alert', color: '#059669' };
      case 'overdue':
        return { icon: 'alert-circle', color: '#EF4444' };
      case 'system':
        return { icon: 'information', color: '#1E40AF' };
      case 'renew':
        return { icon: 'autorenew', color: '#D97706' };
      default:
        return { icon: 'bell', color: '#666' };
    }
  };

  const renderItem = ({ item }) => {
    const typeInfo = getTypeIcon(item.type);
    return (
      <TouchableOpacity onPress={() => handleMarkRead(item.id, item.is_read)}>
        <View style={[styles.item, !item.is_read && styles.unreadItem]}>
          <View style={[styles.iconContainer, { backgroundColor: typeInfo.color + '15' }]}>
            <Icon source={typeInfo.icon} size={24} color={typeInfo.color} />
          </View>
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={[styles.title, !item.is_read && styles.unreadTitle]} numberOfLines={1}>
                {item.title}
              </Text>
              {!item.is_read && <Badge size={8} style={styles.badge} />}
            </View>
            <Text style={styles.body} numberOfLines={2}>{item.content}</Text>
            <Text style={styles.time}>
              {new Date(item.created_at).toLocaleString()}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {unreadCount > 0 && (
        <TouchableOpacity style={styles.markAllButton} onPress={handleMarkAllRead}>
          <Text style={styles.markAllText}>全部标为已读</Text>
        </TouchableOpacity>
      )}
      <FlatList
        data={notifications}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Icon source="bell-outline" size={48} color="#CCC" />
            <Text style={styles.emptyText}>暂无消息通知</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  markAllButton: {
    backgroundColor: '#fff',
    padding: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  markAllText: { color: '#1E40AF', fontSize: 14 },
  listContent: { paddingBottom: 24 },
  item: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  unreadItem: { backgroundColor: '#F0F5FF' },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { fontSize: 15, fontWeight: '500', color: '#333', flex: 1 },
  unreadTitle: { fontWeight: 'bold', color: '#1E40AF' },
  badge: { backgroundColor: '#EF4444' },
  body: { fontSize: 13, color: '#666', marginTop: 4, lineHeight: 20 },
  time: { fontSize: 11, color: '#999', marginTop: 6 },
  empty: { paddingTop: 80, alignItems: 'center' },
  emptyText: { color: '#999', fontSize: 15, marginTop: 12 },
});

export default NotificationScreen;
