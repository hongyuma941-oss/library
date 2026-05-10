import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Text, Button, Surface, Divider, Chip } from 'react-native-paper';
import { useBookStore } from '../../store/bookStore';
import { useBorrowStore } from '../../store/borrowStore';
import { useAuthStore } from '../../store/authStore';
import LoadingSpinner from '../../components/LoadingSpinner';

const BookDetailScreen = ({ route, navigation }) => {
  const { bookId } = route.params;
  const { currentBook, getBookDetail } = useBookStore();
  const { borrowBook, createReservation } = useBorrowStore();
  const getProfile = useAuthStore((s) => s.getProfile);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getBookDetail(bookId);
  }, [bookId]);

  const handleBorrow = async () => {
    setLoading(true);
    try {
      const res = await borrowBook(bookId);
      if (res.code === 200) {
        Alert.alert('成功', '借阅成功，请按时归还');
        getBookDetail(bookId);
        getProfile();
      } else {
        Alert.alert('提示', res.message);
      }
    } catch (error) {
      Alert.alert('错误', error.message || '操作失败');
    } finally {
      setLoading(false);
    }
  };

  const handleReserve = async () => {
    setLoading(true);
    try {
      const res = await createReservation(bookId);
      if (res.code === 200) {
        Alert.alert('成功', '预约成功，到书后会通知您');
      } else {
        Alert.alert('提示', res.message);
      }
    } catch (error) {
      Alert.alert('错误', error.message || '操作失败');
    } finally {
      setLoading(false);
    }
  };

  if (!currentBook) return <LoadingSpinner />;

  const book = currentBook;

  return (
    <ScrollView style={styles.container}>
      <Surface style={styles.coverSection}>
        <View style={styles.coverPlaceholder}>
          <Text style={styles.coverText}>{book.title?.charAt(0) || '书'}</Text>
        </View>
      </Surface>

      <View style={styles.infoSection}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>作者：{book.author || '未知'}</Text>

        <View style={styles.metaRow}>
          <Chip
            mode="outlined"
            style={book.available_count > 0 ? styles.availableChip : styles.unavailableChip}
          >
            {book.available_count > 0 ? '可借' : '已借完'}
          </Chip>
          <Chip mode="outlined" style={styles.categoryChip}>
            {book.category || '未分类'}
          </Chip>
        </View>

        <Divider style={{ marginVertical: 16 }} />

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>ISBN</Text>
          <Text style={styles.detailValue}>{book.isbn}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>出版社</Text>
          <Text style={styles.detailValue}>{book.publisher || '未知'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>索书号</Text>
          <Text style={styles.detailValue}>{book.call_number || '无'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>馆藏位置</Text>
          <Text style={styles.detailValue}>{book.location || '未知'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>馆藏数量</Text>
          <Text style={styles.detailValue}>
            共{book.total_count}册，可借{book.available_count}册
          </Text>
        </View>

        {book.description && (
          <>
            <Divider style={{ marginVertical: 16 }} />
            <Text style={styles.detailLabel}>内容简介</Text>
            <Text style={styles.description}>{book.description}</Text>
          </>
        )}
      </View>

      <View style={styles.actionBar}>
        <Button
          mode="contained"
          onPress={handleBorrow}
          loading={loading}
          disabled={book.available_count <= 0}
          style={styles.borrowButton}
          contentStyle={{ paddingVertical: 6 }}
        >
          {book.available_count > 0 ? '立即借阅' : '已借完'}
        </Button>
        <Button
          mode="outlined"
          onPress={handleReserve}
          disabled={book.available_count > 0}
          style={styles.reserveButton}
          contentStyle={{ paddingVertical: 6 }}
        >
          预约该书
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  coverSection: {
    backgroundColor: '#1E40AF',
    padding: 32,
    alignItems: 'center',
  },
  coverPlaceholder: {
    width: 100,
    height: 140,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverText: { fontSize: 48, color: '#fff', fontWeight: 'bold' },
  infoSection: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  author: { fontSize: 14, color: '#666', marginTop: 8 },
  metaRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  availableChip: { borderColor: '#059669' },
  unavailableChip: { borderColor: '#EF4444' },
  categoryChip: { borderColor: '#1E40AF' },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  detailLabel: { fontSize: 14, color: '#999', fontWeight: '500' },
  detailValue: { fontSize: 14, color: '#333', flex: 1, textAlign: 'right' },
  description: { fontSize: 14, color: '#666', lineHeight: 22, marginTop: 8 },
  actionBar: {
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  borrowButton: { flex: 2, backgroundColor: '#1E40AF', borderRadius: 8 },
  reserveButton: { flex: 1, borderColor: '#1E40AF', borderRadius: 8 },
});

export default BookDetailScreen;
