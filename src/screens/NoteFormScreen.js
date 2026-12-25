import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import ActionButton from '../components/ActionButton';

export default function NoteFormScreen({
  note,
  onSave,
  onBack,
}) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập đầy đủ tiêu đề và nội dung!'
      );
      return;
    }

    onSave({
      id: note?.id || Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.brand}>BAO NOTES</Text>
        <Text style={styles.subtitle}>
          {note ? 'Chỉnh sửa ghi chú' : 'Thêm ghi chú mới'}
        </Text>
        <Text style={styles.student}>
          Đỗ Trung Ngọc Bảo
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.body}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.icon}>✍️</Text>

          <Text style={styles.label}>TIÊU ĐỀ</Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập tiêu đề ghi chú"
            placeholderTextColor="#94A3B8"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>NỘI DUNG</Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Nhập nội dung ghi chú..."
            placeholderTextColor="#94A3B8"
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />
        </View>

        <ActionButton
          title="✓ Lưu ghi chú"
          onPress={handleSave}
        />

        <ActionButton
          title="← Hủy bỏ"
          color="#64748B"
          onPress={onBack}
        />

        <Text style={styles.footer}>
          BAO NOTES • TH01 • React Native
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FF',
  },
  header: {
    backgroundColor: '#4338CA',
    padding: 25,
    paddingBottom: 35,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  brand: {
    fontSize: 30,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#DDD6FE',
    marginTop: 12,
  },
  student: {
    color: '#C7D2FE',
    fontSize: 16,
    marginTop: 8,
  },
  body: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 24,
    marginBottom: 20,
    elevation: 3,
  },
  icon: {
    fontSize: 36,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#7C3AED',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 14,
    padding: 15,
    fontSize: 17,
    color: '#1E1B4B',
    marginBottom: 20,
  },
  textArea: {
    minHeight: 150,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 20,
  },
});