import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Button,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { styles } from '../styles/styles';

interface Props {
  onLogin: (email: string, password: string) => void;
  loading: boolean;
}

export default function LoginForm({ onLogin, loading }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ padding: 20 }}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: 20,
              }}
            >
              Barcode Scanner Apps
            </Text>

            <TextInput
              placeholder="Username"
              placeholderTextColor="#999"
              style={styles.input}
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <View
              style={{
                flexDirection: 'row',
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 8,
                alignItems: 'center',
                marginVertical: 10,
              }}
            >
              <TextInput
                placeholder="Password"
                placeholderTextColor="#999"
                style={{ flex: 1, padding: 12, color: '#000' }}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={{ padding: 10 }}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color="gray"
                />
              </TouchableOpacity>
            </View>

            <Button
              title={loading ? 'Loading...' : 'Login'}
              disabled={loading}
              onPress={() => onLogin(email, password)}
            />
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
