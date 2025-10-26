import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { ArrowLeft, RotateCcw, Trash2 } from 'lucide-react-native';
import JournalEditor from '../components/JournalEditor';
import { todayKey } from '../utils/date';
import { deleteJournal } from '../store/slices/journalSlice'; // adjust path if needed

export default function JournalScreen({ navigation }) {
  const entries = useSelector((s) => s.journal.entries || {});
  const today = todayKey();
  const todaysText = entries[today] || '';
  const sorted = Object.entries(entries).sort((a, b) => (a[0] < b[0] ? 1 : -1)); // newest first

  const dispatch = useDispatch();

  // --- Delete function ---
  const handleDeleteEntry = (date, entryId) => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => dispatch(deleteJournal({ date, id: entryId })).unwrap(),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#F5F3FF' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Journal</Text>
          <TouchableOpacity onPress={() => {}}>
            <RotateCcw size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Today's Entry */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Entry</Text>
          <View style={styles.card}>
            <JournalEditor
              initialText={todaysText}
              date={today}
              onSaved={() => {}}
              style={styles.editor}
            />
          </View>
        </View>

        {/* Previous Entries */}
        {sorted.length > 0 && (
          <View style={[styles.section, { marginTop: 36 }]}>
            <Text style={styles.sectionTitle}>Previous Entries</Text>
            {sorted.map(([date, entries]) =>
              entries.map((entry) => (
                <View key={entry.id} style={styles.entryCard}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <View>
                      <Text style={styles.entryDate}>{date}</Text>
                      <Text style={styles.entryText}>{entry.text}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleDeleteEntry(date, entry.id)}>
                      <Trash2 size={20} color="#FF4D4F" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#6B46C1',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  section: {
    marginTop: 24,
    marginHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E4E0FB',
    padding: 12,
  },
  entryCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E4E0FB',
    padding: 12,
    marginBottom: 10,
  },
  entryDate: {
    fontSize: 12,
    color: '#6B46C1',
    marginBottom: 4,
  },
  entryText: {
    fontSize: 14,
    color: '#2D2D2D',
  },
});
