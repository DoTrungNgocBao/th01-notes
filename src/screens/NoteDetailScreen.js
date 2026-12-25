import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import ActionButton from '../components/ActionButton';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>BAO NOTES</Text>

        <Text style={styles.subtitle}>
          Chi tiết ghi chú
        </Text>

        <Text style={styles.student}>
          Đỗ Trung Ngọc Bảo
        </Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
      >
        <View style={styles.card}>
          <Text style={styles.icon}>📝</Text>

          <Text style={styles.label}>TIÊU ĐỀ</Text>

          <Text style={styles.title}>
            {note.title}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>NỘI DUNG</Text>

          <Text style={styles.content}>
            {note.content}
          </Text>
        </View>

        <ActionButton
          title="✎ Chỉnh sửa ghi chú"
          onPress={() => onEdit(note)}
        />

        <ActionButton
          title="← Quay lại danh sách"
          color="#4338CA"
          onPress={onBack}
        />

        <Text style={styles.footer}>
          BAO NOTES • TH01 • React Native
        </Text>
      </ScrollView>
    </View>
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
    flex: 1,
  },
  bodyContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 24,
    marginBottom: 20,
    elevation: 3,
  },
  icon: {
    fontSize: 42,
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#7C3AED',
    letterSpacing: 1,
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E1B4B',
    lineHeight: 35,
  },
  divider: {
    height: 1,
    backgroundColor: '#EDE9FE',
    marginVertical: 24,
  },
  content: {
    fontSize: 18,
    color: '#475569',
    lineHeight: 29,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 20,
  },
});