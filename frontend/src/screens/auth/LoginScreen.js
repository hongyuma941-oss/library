import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { TextInput, Button, Text, Surface } from 'react-native-paper';
import { useAuthStore } from '../../store/authStore';

const LoginScreen = () => {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore((s) => s.login);

  const handleLogin = async () => {
    if (!studentId.trim() || !password.trim()) {
      Alert.alert('提示', '请输入学号和密码');
      return;
    }

    setLoading(true);
    try {
      const res = await login(studentId.trim(), password);
      if (res.code !== 200) {
        Alert.alert('登录失败', res.message || '学号或密码错误');
      }
    } catch (error) {
      Alert.alert('登录失败', error.message || '网络连接失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.schoolName}>南昌航空大学</Text>
        <Text style={styles.appName}>图书借阅系统</Text>
      </View>

      <Surface style={styles.formCard}>
        <Text style={styles.formTitle}>统一身份认证登录</Text>

        <TextInput
          label="学号"
          value={studentId}
          onChangeText={setStudentId}
          mode="outlined"
          keyboardType="number-pad"
          left={<TextInput.Icon icon="account" />}
          style={styles.input}
          placeholder="请输入学号"
        />

        <TextInput
          label="密码"
          value={password}
          onChangeText={setPassword}
          mode="outlined"
          secureTextEntry={!showPassword}
          left={<TextInput.Icon icon="lock" />}
          right={
            <TextInput.Icon
              icon={showPassword ? 'eye-off' : 'eye'}
              onPress={() => setShowPassword(!showPassword)}
            />
          }
          style={styles.input}
          placeholder="请输入密码"
        />

        <Button
          mode="contained"
          onPress={handleLogin}
          loading={loading}
          disabled={loading}
          style={styles.loginButton}
          contentStyle={{ paddingVertical: 6 }}
        >
          登 录
        </Button>

        <Text style={styles.hint}>
          使用学校统一身份认证账号登录
        </Text>
      </Surface>

      <Text style={styles.copyright}>
        © 南昌航空大学图书馆
      </Text>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E40AF',
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  schoolName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  appName: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    elevation: 4,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  loginButton: {
    marginTop: 8,
    backgroundColor: '#1E40AF',
    borderRadius: 8,
  },
  hint: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 16,
  },
  copyright: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.6)',
    marginTop: 32,
    fontSize: 12,
  },
});

export default LoginScreen;
