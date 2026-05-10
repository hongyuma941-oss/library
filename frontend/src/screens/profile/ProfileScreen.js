import React from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Surface, Avatar, List, Divider, Button } from 'react-native-paper';
import { useAuthStore } from '../../store/authStore';

const ProfileScreen = ({ navigation }) => {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    Alert.alert('退出登录', '确定要退出登录吗？', [
      { text: '取消', style: 'cancel' },
      { text: '确定', onPress: () => logout() },
    ]);
  };

  const cardStatusText = {
    normal: '正常',
    suspended: '已停用',
    expired: '已过期',
  };

  const cardStatusColor = {
    normal: '#059669',
    suspended: '#EF4444',
    expired: '#D97706',
  };

  return (
    <ScrollView style={styles.container}>
      <Surface style={styles.header}>
        <Avatar.Text
          size={64}
          label={user?.name?.charAt(0) || '?'}
          style={{ backgroundColor: '#1E40AF' }}
        />
        <Text style={styles.userName}>{user?.name || '未知用户'}</Text>
        <Text style={styles.studentId}>{user?.student_id}</Text>
      </Surface>

      <Surface style={styles.section}>
        <View style={styles.cardStatus}>
          <Text style={styles.cardStatusLabel}>借阅证状态</Text>
          <Text
            style={[
              styles.cardStatusValue,
              { color: cardStatusColor[user?.card_status] || '#999' },
            ]}
          >
            {cardStatusText[user?.card_status] || '未知'}
          </Text>
        </View>
      </Surface>

      <Surface style={styles.section}>
        <List.Item
          title="院系"
          description={user?.department || '未设置'}
          left={(props) => <List.Icon {...props} icon="school" />}
        />
        <Divider />
        <List.Item
          title="专业"
          description={user?.major || '未设置'}
          left={(props) => <List.Icon {...props} icon="book-education" />}
        />
        <Divider />
        <List.Item
          title="手机号"
          description={user?.phone || '未设置'}
          left={(props) => <List.Icon {...props} icon="phone" />}
        />
        <Divider />
        <List.Item
          title="邮箱"
          description={user?.email || '未设置'}
          left={(props) => <List.Icon {...props} icon="email" />}
        />
      </Surface>

      <Surface style={styles.section}>
        <List.Item
          title="借阅历史"
          left={(props) => <List.Icon {...props} icon="book-open-variant" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate('BorrowHistory')}
        />
        <Divider />
        <List.Item
          title="我的预约"
          left={(props) => <List.Icon {...props} icon="bookmark" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate('Reservations')}
        />
        <Divider />
        <List.Item
          title="设置"
          left={(props) => <List.Icon {...props} icon="cog" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => navigation.navigate('Settings')}
        />
      </Surface>

      <View style={styles.logoutSection}>
        <Button
          mode="outlined"
          onPress={handleLogout}
          textColor="#EF4444"
          style={styles.logoutButton}
        >
          退出登录
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    backgroundColor: '#1E40AF',
    alignItems: 'center',
    padding: 32,
    paddingTop: 48,
  },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginTop: 12 },
  studentId: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  section: {
    backgroundColor: '#fff',
    marginTop: 12,
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  cardStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  cardStatusLabel: { fontSize: 15, color: '#333' },
  cardStatusValue: { fontSize: 15, fontWeight: 'bold' },
  logoutSection: { padding: 24, alignItems: 'center' },
  logoutButton: { borderColor: '#EF4444', width: '60%' },
});

export default ProfileScreen;
