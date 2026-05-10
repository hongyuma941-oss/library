import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  RefreshControl,
} from 'react-native';
import { Text, Card, Button, Chip } from 'react-native-paper';
import { useBorrowStore } from '../../store/borrowStore';

const ReservationScreen = () => {
  const [records, setRecords] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const { getReservations, cancelReservation } = useBorrowStore();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getReservations();
    if (res.code === 200) {
      setRecords(res.data.list);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleCancel = async (reservationId) => {
    Alert.alert('取消预约', '确定要取消该预约吗？', [
      { text: '否', style: 'cancel' },
      {
        text: '是',
        onPress: async () => {
          const res = await cancelReservation(reservationId);
          if (res.code === 200) {
            Alert.alert('成功', '取消预约成功');
            loadData();
          } else {
            Alert.alert('提示', res.message);
          }
        },
      },
    ]);
  };

  const getStatusChip = (status) => {
    const styleMap = {
      waiting: { bg: '#FEF3C7', text: '#D97706', label: '等待中' },
      fulfilled: { bg: '#D1FAE5', text: '#059669', label: '已到书' },
      cancelled: { bg: '#F3F4F6', text: '#6B7280', label: '已取消' },
      expired: { bg: '#FEE2E2', text: '#EF4444', label: '已过期' },
    };
    const s = styleMap[status] || styleMap.waiting;
    return (
      <Chip mode="flat" style={{ backgroundColor: s.bg }}>
        <Text style={{ color: s.text, fontSize: 11 }}>{s.label}</Text>
      </Chip>
    );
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
        <Text style={styles.author}>{item.book?.author}</Text>
        <Text style={styles.dateText}>预约日期：{new Date(item.reserve_date).toLocaleDateString()}</Text>
        {item.status === 'waiting' && (
          <View style={styles.actions}>
            <Button
              mode="outlined"
              onPress={() => handleCancel(item.id)}
              textColor="#EF4444"
              style={styles.cancelButton}
            >
              取消预约
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={records}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>暂无预约记录</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  listContent: { padding: 16, paddingBottom: 24 },
  card: { marginBottom: 8, elevation: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', flex: 1, marginRight: 8 },
  author: { fontSize: 13, color: '#666', marginTop: 2 },
  dateText: { fontSize: 12, color: '#999', marginTop: 8 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 },
  cancelButton: { borderColor: '#EF4444' },
  empty: { paddingTop: 60, alignItems: 'center' },
  emptyText: { color: '#999', fontSize: 15 },
});

export default ReservationScreen;
