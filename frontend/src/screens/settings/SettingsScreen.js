import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, List, Divider, Button, Dialog, TextInput } from 'react-native-paper';
import { useAuthStore } from '../../store/authStore';

const SettingsScreen = ({ navigation }) => {
  const { changePassword, logout } = useAuthStore();
  const [visible, setVisible] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert('提示', '请填写所有密码字段');
      return;
    }
    if (newPassword.length < 6) {
      Alert.alert('提示', '新密码长度不能少于6位');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('提示', '两次输入的新密码不一致');
      return;
    }

    setLoading(true);
    try {
      const res = await changePassword(oldPassword, newPassword);
      if (res.code === 200) {
        Alert.alert('成功', '密码修改成功，请重新登录', [
          { text: '确定', onPress: () => { setVisible(false); logout(); } },
        ]);
      } else {
        Alert.alert('提示', res.message);
      }
    } catch (error) {
      Alert.alert('错误', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('退出登录', '确定要退出登录吗？', [
      { text: '取消', style: 'cancel' },
      { text: '确定', onPress: () => logout() },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>账户设置</Text>
        <List.Item
          title="修改密码"
          description="修改登录密码"
          left={(props) => <List.Icon {...props} icon="lock-reset" />}
          right={(props) => <List.Icon {...props} icon="chevron-right" />}
          onPress={() => setVisible(true)}
        />
        <Divider />
        <List.Item
          title="退出登录"
          description="退出当前账户"
          left={(props) => <List.Icon {...props} icon="logout" color="#EF4444" />}
          onPress={handleLogout}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>关于</Text>
        <List.Item
          title="APP 版本"
          description="v1.0.0"
          left={(props) => <List.Icon {...props} icon="information" />}
        />
        <Divider />
        <List.Item
          title="南昌航空大学图书馆"
          description="© 2024 南昌航空大学图书馆"
          left={(props) => <List.Icon {...props} icon="domain" />}
        />
      </View>

      <Dialog visible={visible} onDismiss={() => setVisible(false)}>
        <Dialog.Title>修改密码</Dialog.Title>
        <Dialog.Content>
          <TextInput
            label="原密码"
            value={oldPassword}
            onChangeText={setOldPassword}
            secureTextEntry
            mode="outlined"
            style={styles.dialogInput}
          />
          <TextInput
            label="新密码"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
            mode="outlined"
            style={styles.dialogInput}
          />
          <TextInput
            label="确认新密码"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            mode="outlined"
            style={styles.dialogInput}
          />
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={() => setVisible(false)}>取消</Button>
          <Button onPress={handleChangePassword} loading={loading}>确认</Button>
        </Dialog.Actions>
      </Dialog>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  section: {
    backgroundColor: '#fff',
    marginTop: 12,
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 13,
    color: '#999',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  dialogInput: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
});

export default SettingsScreen;
