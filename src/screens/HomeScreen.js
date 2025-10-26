/**
 * screens/HomeScreen.js
 *
 * What it does:
 * - Main screen showing today's date, sign dropdown, horoscope card, and button to navigate to Journal screen.
 *
 * Hooks used:
 * - useDispatch, useSelector to work with Redux.
 * - useEffect to load journals on mount and to fetch horoscope when sign changes.
 *
 * Behavior:
 * - When sign changes, dispatches loadHoroscope({sign}).
 * - Shows loading spinner while horoscope is being fetched.
 * - On mount loads all journals (so Journal screen shows entries).
 *
 * UI:
 * - Purple header with rounded bottom.
 * - White card containers with shadows.
 * - Polished “Write Journal” button.
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SignDropdown from '../components/SignDropdown';
import HoroscopeCard from '../components/HoroscopeCard';
import { setSign, loadHoroscope } from '../store/slices/horoscopeSlice';
import { loadJournals } from '../store/slices/journalSlice';
import { niceDate } from '../utils/date';
import { BookOpen } from 'lucide-react-native'; // nice icon for journal button

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const sign = useSelector((s) => s.horoscope.sign);
  const { data, loading } = useSelector((s) => s.horoscope);

  useEffect(() => {
    dispatch(loadJournals());
  }, [dispatch]);

  useEffect(() => {
    dispatch(loadHoroscope({ sign }));
  }, [dispatch, sign]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Astro Journal</Text>
        <Text style={styles.headerDate}>{niceDate()}</Text>
      </View>

      {/*Zodiac Selector */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Zodiac Sign</Text>
        <View style={styles.card}>
          <SignDropdown value={sign} onChange={(v) => dispatch(setSign(v))} />
        </View>
      </View>

      {/* Horoscope Card */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Horoscope</Text>
        {loading ? (
          <View style={[styles.card, styles.loadingCard]}>
            <ActivityIndicator size="large" color="#6B46C1" />
            <Text style={styles.loadingText}>Reading your stars...</Text>
          </View>
        ) : (
          <View style={styles.card}>
            <HoroscopeCard data={data} />
          </View>
        )}
      </View>

      {/* Journal Button */}
      <TouchableOpacity
        style={styles.journalButton}
        onPress={() => navigation.navigate('Journal')}
        activeOpacity={0.8}
      >
        <BookOpen size={22} color="#fff" />
        <Text style={styles.journalButtonText}>Write Journal</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FF',
  },
  header: {
    backgroundColor: '#6B46C1',
    paddingTop: 40,
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  headerDate: {
    fontSize: 16,
    color: '#E9D5FF',
  },
  section: {
    marginHorizontal: 20,
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#6B46C1',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  loadingCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    color: '#6B7280',
  },
  journalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6B46C1',
    marginHorizontal: 20,
    marginTop: 40,
    paddingVertical: 16,
    borderRadius: 18,
    shadowColor: '#6B46C1',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 5,
  },
  journalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 8,
  },
});
