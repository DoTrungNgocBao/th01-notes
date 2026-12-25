import React, { useState } from 'react';

import {
  View,
  Alert,
  StyleSheet,
  Platform,
  StatusBar as RNStatusBar,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

const initialNotes = [
  {
    id: '1',
    title: 'Kế hoạch học tập',
    content: 'Hoàn thành bài thực hành React Native TH01.',
  },
  {
    id: '2',
    title: 'Công việc hôm nay',
    content: 'Học lập trình, kiểm thử Expo và cập nhật GitHub.',
  },
  {
    id: '3',
    title: 'Ý tưởng dự án',
    content: 'Xây dựng ứng dụng ghi chú BAO NOTES.',
  },
  {
    id: '4',
    title: 'Mục tiêu cá nhân',
    content: 'Nâng cao kỹ năng lập trình ứng dụng di động.',
  },
];

export default function App() {
  const [notes, setNotes] = useState(initialNotes);

  const [currentScreen, setCurrentScreen] =
    useState('list');

  const [selectedNote, setSelectedNote] =
    useState(null);

  const handleSelectNote = (note) => {
    setSelectedNote(note);
    setCurrentScreen('detail');
  };

  const handleBack = () => {
    setCurrentScreen('list');
    setSelectedNote(null);
  };

  const handleAddNote = () => {
    setSelectedNote(null);
    setCurrentScreen('form');
  };

  const handleEditNote = (note) => {
    setSelectedNote(note);
    setCurrentScreen('form');
  };

  const handleSaveNote = (note) => {
    const isEditing = selectedNote !== null;

    setNotes((previousNotes) => {
      if (isEditing) {
        return previousNotes.map((item) =>
          item.id === note.id ? note : item
        );
      }

      return [note, ...previousNotes];
    });

    setSelectedNote(null);
    setCurrentScreen('list');

    Alert.alert(
      'Thành công',
      isEditing
        ? 'Đã cập nhật ghi chú!'
        : 'Đã thêm ghi chú mới!'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        style="light"
        backgroundColor="#4338CA"
      />

      {currentScreen === 'list' && (
        <NotesListScreen
          notes={notes}
          onSelectNote={handleSelectNote}
          onAddNote={handleAddNote}
        />
      )}

      {currentScreen === 'detail' && selectedNote && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={handleBack}
          onEdit={handleEditNote}
        />
      )}

      {currentScreen === 'form' && (
        <NoteFormScreen
          note={selectedNote}
          onSave={handleSaveNote}
          onBack={handleBack}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4338CA',
    paddingTop:
      Platform.OS === 'android'
        ? RNStatusBar.currentHeight || 0
        : 50,
  },
});