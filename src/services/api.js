/**
 * services/api.js
 *
 * What it does:
 * - Provides function to fetch horoscope from public API (aztro.sameerkumar.website).
 * - Implements robust fallback to SAMPLE data if the API call fails (network/timeout).
 *
 * Exports:
 * - fetchHoroscope(sign) -> returns normalized horoscope object
 *
 * Notes:
 * - The public endpoint expects POST; we use axios.post with URLSearchParams.
 * - Timeout is set to 5s; adjust as needed.
 */

import axios from 'axios';

// Basic sample fallback data for multiple signs.
// This is used when the remote API is unavailable.
const SAMPLE = {
  Aries: {
    date_range: 'Mar 21 - Apr 19',
    current_date: new Date().toDateString(),
    description: 'Today: fresh starts — small risks can bring growth. Be kind to yourself.',
    compatibility: 'Leo',
    mood: 'Energetic',
    color: 'Red',
    lucky_number: '7',
    lucky_time: '11:00 AM'
  },
  Taurus: {
    date_range: 'Apr 20 - May 20',
    current_date: new Date().toDateString(),
    description: 'Steady progress. Focus on finances and reliable routines today.',
    compatibility: 'Virgo',
    mood: 'Grounded',
    color: 'Green',
    lucky_number: '4',
    lucky_time: '3:00 PM'
  },
  // ... add more
};

export async function fetchHoroscope(sign = 'aries') {
  // Normalize sign: API expects lowercase; SAMPLE keys are capitalized.
  const normalized = sign.toLowerCase();
  try {
    // API instructions from assessment require POST with sign & day
    const params = new URLSearchParams();
    params.append('sign', normalized);
    params.append('day', 'today');

    // some implementations expect POST to root, others accept query — we include both to be safe
    const url = `https://aztro.sameerkumar.website?sign=${normalized}&day=today`;
    const response = await axios.post(url, params.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 5000,
    });

    const data = response.data || {};

    return {
      date_range: data.date_range || '',
      current_date: data.current_date || new Date().toDateString(),
      description: data.description || 'No description.',
      compatibility: data.compatibility || '-',
      mood: data.mood || '-',
      color: data.color || '-',
      lucky_number: data.lucky_number || '-',
      lucky_time: data.lucky_time || '-',
    };
  } catch (e) {
    // On failure, return a SAMPLE or a generic fallback
    const key = sign.charAt(0).toUpperCase() + sign.slice(1).toLowerCase();
    return SAMPLE[key] || {
      date_range: '',
      current_date: new Date().toDateString(),
      description: 'No horoscope available. Make your own luck today!',
      compatibility: '-',
      mood: '-',
      color: '-',
      lucky_number: '-',
      lucky_time: '-',
    };
  }
}
