import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import NoteCard from '../components/NoteCard';
import ActionButton from '../components/ActionButton';

export default function NotesListScreen({
  notes,
  onSelectNote,
  onAddNote,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NB</Text>
        </View>

        <Text style={styles.brand}>BAO NOTES</Text>

        <Text style={styles.student}>
          Đỗ Trung Ngọc Bảo
        </Text>

        <Text style={styles.subtitle}>
          Ghi lại ý tưởng, lưu giữ mỗi ngày
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.headingRow}>
          <Text style={styles.heading}>
            Ghi chú của tôi
          </Text>

          <Text style={styles.count}>
            {notes.length} ghi chú
          </Text>
        </View>

        <FlatList
          data={notes}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <NoteCard
              note={item}
              onPress={onSelectNote}
            />
          )}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Chưa có ghi chú nào.
            </Text>
          }
        />

        <ActionButton
          title="+ Thêm ghi chú mới"
          onPress={onAddNote}
        />

        <Text style={styles.footer}>
          TH01 • React Native & Expo
        </Text>
      </View>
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
    paddingTop: 24,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatar: {
    width: 55,
    height: 55,
    backgroundColor: '#A78BFA',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
  },
  student: {
    color: '#DDD6FE',
    fontSize: 18,
    marginTop: 6,
    fontWeight: '600',
  },
  subtitle: {
    color: '#C7D2FE',
    fontSize: 14,
    marginTop: 8,
  },
  body: {
    flex: 1,
    padding: 20,
  },
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E1B4B',
  },
  count: {
    color: '#7C3AED',
    fontSize: 13,
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#64748B',
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 12,
  },
});