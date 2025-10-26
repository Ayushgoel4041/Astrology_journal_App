/**
 * components/SignDropdown.js
 *
 * What it does:
 * - Renders a picker/dropdown for selecting zodiac sign.
 *
 * Props:
 * - value: current sign (string, e.g., 'aries')
 * - onChange: function(newSign) -> called when user selects a sign
 *
 * Notes:
 * - Uses React Native Picker-like UI (for cross-platform compatibility we conditionally
 *   render <Picker> on mobile and <select> fallback for web).
 * - The component is intentionally minimal to be styled by the parent screen.
 */
import React from 'react';
import { View, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const SIGNS = [
  'aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'
];

export default function SignDropdown({ value, onChange }) {
  if (Platform.OS === 'web') {
    return (
      <View style={{ marginVertical: 8 }}>
        <select value={value} onChange={(e) => onChange(e.target.value)} style={{ padding: 8, fontSize: 16 }}>
          {SIGNS.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </View>
    );
  }

  // Mobile: iOS / Android
  return (
    <View style={{ marginVertical: 8, borderWidth: 1, borderRadius: 6, overflow: 'hidden' }}>
      <Picker selectedValue={value} onValueChange={(itemValue) => onChange(itemValue)}>
        {SIGNS.map((s) => (
          <Picker.Item key={s} label={s.charAt(0).toUpperCase() + s.slice(1)} value={s} />
        ))}
      </Picker>
    </View>
  );
}
