import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, Surface, Card, Button, IconButton } from 'react-native-paper';
import { useAuthStore } from '../../store/authStore';
import { useBorrowStore } from '../../store/borrowStore';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const user = useAuthStore((s) => s.user);
  const navigation = useNavigation();
  const { records, getBorrowHistory } = useBorrowStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    getBorrowHistory({ status: 'borrowing', page_size: 5 });
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await getBorrowHistory({ status: 'borrowing', page_size: 5 });
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Surface style={styles.welcomeCard}>
        <Text style={styles.greeting}>你好，{user?.name || '同学'}</Text>
        <Text style={styles.subtitle}>
          借阅证状态：
          <Text style={styles.statusNormal}>{user?.card_status === 'normal' ? '正常' : '异常'}</Text>
        </Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user?.current_borrow_count || 0}</Text>
            <Text style={styles.statLabel}>当前借阅</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user?.max_borrow_count || 10}</Text>
            <Text style={styles.statLabel}>最大可借</Text>
          </View>
        </View>
      </Surface>

      <View style={styles.quickActions}>
        <Card
          style={styles.actionCard}
          onPress={() => navigation.navigate('BookSearch')}
        >
          <View style={styles.actionContent}>
            <IconButton icon="magnify" size={32} iconColor="#1E40AF" />
            <Text style={styles.actionText}>图书检索</Text>
          </View>
        </Card>
        <Card
          style={styles.actionCard}
          onPress={() => navigation.navigate('BorrowHistory')}
        >
          <View style={styles.actionContent}>
            <IconButton icon="book-open-variant" size={32} iconColor="#059669" />
            <Text style={styles.actionText}>借阅记录</Text>
          </View>
        </Card>
        <Card
          style={styles.actionCard}
          onPress={() => navigation.navigate('Reservations')}
        >
          <View style={styles.actionContent}>
            <IconButton icon="bookmark" size={32} iconColor="#D97706" />
            <Text style={styles.actionText}>我的预约</Text>
          </View>
        </Card>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>当前借阅</Text>
          <Button mode="text" onPress={() => navigation.navigate('BorrowHistory')}>
            查看全部
          </Button>
        </View>
        {records.length === 0 ? (
          <Surface style={styles.emptyCard}>
            <Text style={styles.emptyText}>暂无在借图书</Text>
          </Surface>
        ) : (
          records.map((record) => (
            <Card key={record.id} style={styles.borrowCard}>
              <Card.Content>
                <Text style={styles.bookTitle}>{record.book?.title || '未知图书'}</Text>
                <Text style={styles.bookInfo}>
                  借阅日期：{record.borrow_date} ｜ 应还日期：{record.due_date}
                </Text>
              </Card.Content>
            </Card>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  welcomeCard: {
    backgroundColor: '#1E40AF',
    padding: 24,
    borderRadius: 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  greeting: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  statusNormal: { color: '#4ADE80' },
  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 16,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  divider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
  quickActions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  actionCard: { flex: 1, elevation: 2 },
  actionContent: { alignItems: 'center', padding: 12 },
  actionText: { fontSize: 14, color: '#333', fontWeight: '500' },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  emptyCard: {
    padding: 32,
    alignItems: 'center',
    borderRadius: 12,
  },
  emptyText: { color: '#999', fontSize: 14 },
  borrowCard: { marginBottom: 8, elevation: 1 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  bookInfo: { fontSize: 13, color: '#666', marginTop: 4 },
});

export default HomeScreen;
