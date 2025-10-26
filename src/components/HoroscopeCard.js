import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HoroscopeCard({ data }) {
  if (!data) return null;
  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.dateRange}>{data.date_range}</Text>
        <Text style={styles.currentDate}>{data.current_date}</Text>
      </View>

      <Text style={styles.description}>{data.description}</Text>

      <View style={styles.row}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Mood: {data.mood}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>Color: {data.color}</Text>
        </View>
      </View>

      <Text style={styles.small}>
        Compatibility: <Text style={styles.highlight}>{data.compatibility}</Text> • 
        Lucky #: <Text style={styles.highlight}>{data.lucky_number}</Text> • 
        Time: <Text style={styles.highlight}>{data.lucky_time}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dateRange: {
    fontSize: 14,
    color: '#6B46C1',
    fontWeight: '600',
  },
  currentDate: {
    fontSize: 12,
    color: '#9E9E9E',
  },
  description: {
    fontSize: 16,
    color: '#2D2D2D',
    lineHeight: 24,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 10, // spacing between tags (RN 0.70+ supports gap)
    marginBottom: 12,
  },
  tag: {
    backgroundColor: '#EDE2FF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 13,
    color: '#6B46C1',
    fontWeight: '500',
  },
  small: {
    fontSize: 12,
    color: '#555',
  },
  highlight: {
    fontWeight: '600',
    color: '#6B46C1',
  },
});
