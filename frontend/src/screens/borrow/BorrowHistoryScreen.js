import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  RefreshControl,
} from 'react-native';
import { Text, Card, Button, Chip, SegmentedButtons } from 'react-native-paper';
import { useBorrowStore } from '../../store/borrowStore';
import { useAuthStore } from '../../store/authStore';
import LoadingSpinner from '../../components/LoadingSpinner';

const BorrowHistoryScreen = () => {
  const [activeTab, setActiveTab] = useState('borrowing');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { records, total, getBorrowHistory, returnBook, renewBook } = useBorrowStore();
  const getProfile = useAuthStore((s) => s.getProfile);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = () => {
    let status = activeTab === 'all' ? undefined : activeTab;
    getBorrowHistory({ status });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleReturn = async (borrowId) => {
    Alert.alert('确认归还', '确定要归还该图书吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '确定',
        onPress: async () => {
          setLoading(true);
          try {
            const res = await returnBook(borrowId);
            if (res.code === 200) {
              Alert.alert('成功', '归还成功');
              loadData();
              getProfile();
            } else {
              Alert.alert('提示', res.message);
            }
          } catch (error) {
            Alert.alert('错误', error.message);
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const handleRenew = async (borrowId) => {
    Alert.alert('确认续借', '确定要续借该书吗？（每书最多续借1次）', [
      { text: '取消', style: 'cancel' },
      {
        text: '确定',
        onPress: async () => {
          setLoading(true);
          try {
            const res = await renewBook(borrowId);
            if (res.code === 200) {
              Alert.alert('成功', '续借成功');
              loadData();
            } else {
              Alert.alert('提示', res.message);
            }
          } catch (error) {
            Alert.alert('错误', error.message);
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const getStatusChip = (status) => {
    switch (status) {
      case 'borrowing':
        return <Chip mode="flat" style={styles.chipBorrowing} textStyle={styles.chipText}>借阅中</Chip>;
      case 'returned':
        return <Chip mode="flat" style={styles.chipReturned} textStyle={styles.chipText}>已归还</Chip>;
      case 'overdue':
        return <Chip mode="flat" style={styles.chipOverdue} textStyle={styles.chipText}>已逾期</Chip>;
      default:
        return null;
    }
  };

  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Text style={styles.bookTitle} numberOfLines={1}>
            {item.book?.title || '未知图书'}
          </Text>
          {getStatusChip(item.status)}
        </View>
        <Text style={styles.bookAuthor}>{item.book?.author}</Text>
        <View style={styles.dateRow}>
          <Text style={styles.dateText}>借阅：{item.borrow_date}</Text>
          <Text style={styles.dateText}>应还：{item.due_date}</Text>
        </View>
        {item.status === 'borrowing' && (
          <View style={styles.actions}>
            <Button
              mode="contained"
              onPress={() => handleReturn(item.id)}
              loading={loading}
              style={styles.returnButton}
              contentStyle={{ paddingVertical: 2 }}
            >
              归还
            </Button>
            <Button
              mode="outlined"
              onPress={() => handleRenew(item.id)}
              disabled={item.renew_count >= 1}
              style={styles.renewButton}
              contentStyle={{ paddingVertical: 2 }}
            >
              续借
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <SegmentedButtons
        value={activeTab}
        onValueChange={setActiveTab}
        buttons={[
          { value: 'borrowing', label: '借阅中' },
          { value: 'returned', label: '已还' },
          { value: 'all', label: '全部' },
        ]}
        style={styles.segment}
      />
      <FlatList
        data={records}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>暂无记录</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  segment: { margin: 16, backgroundColor: '#fff' },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  card: { marginBottom: 8, elevation: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', flex: 1, marginRight: 8 },
  bookAuthor: { fontSize: 13, color: '#666', marginTop: 2 },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  dateText: { fontSize: 12, color: '#999' },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 12,
  },
  returnButton: { backgroundColor: '#059669' },
  renewButton: { borderColor: '#1E40AF' },
  chipBorrowing: { backgroundColor: '#DBEAFE' },
  chipReturned: { backgroundColor: '#D1FAE5' },
  chipOverdue: { backgroundColor: '#FEE2E2' },
  chipText: { fontSize: 11 },
  empty: { paddingTop: 60, alignItems: 'center' },
  emptyText: { color: '#999', fontSize: 15 },
});

export default BorrowHistoryScreen;
