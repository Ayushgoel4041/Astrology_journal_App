import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  Alert,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { Save } from 'lucide-react-native';
import { saveJournal } from '../store/slices/journalSlice';
import { todayKey } from '../utils/date';

export default function JournalEditor({ date = todayKey(), onSaved }) {
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const handleSave = async () => {
    if (!text.trim()) {
      Alert.alert('Empty Entry', 'Please write something before saving.');
      return;
    }

    try {
      await dispatch(saveJournal({ date, text })).unwrap();
      setText(''); // clear input after save
      Alert.alert('Saved!', 'Your journal entry has been saved.');
      if (onSaved) onSaved();
    } catch (e) {
      Alert.alert('Error', 'Failed to save your entry.');
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Journal — {date}</Text>
      <TextInput
        style={styles.input}
        multiline
        placeholder="Write something about your day..."
        value={text}
        onChangeText={setText}
      />
      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        activeOpacity={0.85}
      >
        <Save size={18} color="#fff" />
        <Text style={styles.saveButtonText}>Save Entry</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 12 },
  input: {
    minHeight: 140,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    textAlignVertical: 'top',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B46C1',
    marginTop: 18,
    paddingVertical: 14,
    borderRadius: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
    marginLeft: 8,
  },
  label: { marginBottom: 6, fontWeight: '700' },
});
