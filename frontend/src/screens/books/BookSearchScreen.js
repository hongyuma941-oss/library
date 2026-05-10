import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { TextInput, Text, Card, Chip, ActivityIndicator } from 'react-native-paper';
import { useBookStore } from '../../store/bookStore';
import { useNavigation } from '@react-navigation/native';

const BookSearchScreen = () => {
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const { books, total, categories, isLoading, searchBooks, getCategories } = useBookStore();
  const navigation = useNavigation();

  useEffect(() => {
    getCategories();
    searchBooks({});
  }, []);

  const handleSearch = () => {
    searchBooks({ keyword, category: selectedCategory });
  };

  const renderBook = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
    >
      <Card style={styles.bookCard}>
        <Card.Content style={styles.bookContent}>
          <View style={styles.bookInfo}>
            <Text style={styles.bookTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.bookAuthor}>{item.author}</Text>
            <Text style={styles.bookMeta}>{item.publisher} | {item.call_number}</Text>
          </View>
          <View style={styles.bookStatus}>
            <Chip
              mode="outlined"
              textStyle={{ fontSize: 12 }}
              style={item.available_count > 0 ? styles.availableChip : styles.unavailableChip}
            >
              {item.available_count > 0 ? '可借' : '已借完'}
            </Chip>
            <Text style={styles.countText}>共{item.total_count}册</Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          value={keyword}
          onChangeText={setKeyword}
          mode="outlined"
          placeholder="搜索书名、作者、ISBN"
          left={<TextInput.Icon icon="magnify" />}
          right={
            <TextInput.Icon icon="send" onPress={handleSearch} />
          }
          onSubmitEditing={handleSearch}
          style={styles.searchInput}
        />
      </View>

      {categories.length > 0 && (
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          style={styles.categoryList}
          contentContainerStyle={styles.categoryContent}
          renderItem={({ item }) => (
            <Chip
              selected={selectedCategory === item}
              onPress={() => {
                const newCat = selectedCategory === item ? '' : item;
                setSelectedCategory(newCat);
                searchBooks({ keyword, category: newCat });
              }}
              style={[
                styles.categoryChip,
                selectedCategory === item && styles.categoryChipSelected,
              ]}
              textStyle={{
                color: selectedCategory === item ? '#fff' : '#666',
              }}
            >
              {item}
            </Chip>
          )}
        />
      )}

      <Text style={styles.resultCount}>共找到 {total} 本图书</Text>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#1E40AF" />
      ) : (
        <FlatList
          data={books}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderBook}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>没有找到相关图书</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  searchBar: { padding: 16, backgroundColor: '#fff', elevation: 2 },
  searchInput: { backgroundColor: '#fff' },
  categoryList: { maxHeight: 48, backgroundColor: '#fff' },
  categoryContent: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  categoryChip: { backgroundColor: '#F0F0F0' },
  categoryChipSelected: { backgroundColor: '#1E40AF' },
  resultCount: { padding: 16, color: '#666', fontSize: 13 },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  bookCard: { marginBottom: 8, elevation: 1 },
  bookContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bookInfo: { flex: 1, marginRight: 12 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  bookAuthor: { fontSize: 13, color: '#666', marginTop: 2 },
  bookMeta: { fontSize: 12, color: '#999', marginTop: 4 },
  bookStatus: { alignItems: 'center', justifyContent: 'center' },
  availableChip: { borderColor: '#059669' },
  unavailableChip: { borderColor: '#EF4444' },
  countText: { fontSize: 11, color: '#999', marginTop: 4 },
  emptyContainer: { paddingTop: 60, alignItems: 'center' },
  emptyText: { color: '#999', fontSize: 15 },
});

export default BookSearchScreen;
