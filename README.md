# 🌟 Astro Journal App

A beautiful React Native application that combines daily horoscopes with personal journaling. Built with Expo, Redux Toolkit, and modern React Native practices.

## ✨ Features

### Horoscope Integration
- **Real-time Horoscope Fetching**: Get daily horoscopes from the Aztro API
- **12 Zodiac Signs**: Support for all zodiac signs with easy selection
- **Rich Horoscope Data**: Includes mood, color, compatibility, lucky numbers, and time
- **Offline Fallback**: Graceful fallback to sample data when API is unavailable
- **Beautiful UI**: Elegant cards with purple theme and smooth animations

### Personal Journaling
- **Daily Journal Entries**: Write and save personal thoughts for each day
- **Multiple Entries per Day**: Support for multiple journal entries on the same date
- **Persistent Storage**: All entries saved locally using AsyncStorage
- **Entry Management**: View, edit, and delete previous journal entries
- **Auto-save Ready**: Debounced save functionality for smooth user experience

### Modern UI/UX
- **Purple Theme**: Consistent purple color scheme throughout the app
- **Card-based Design**: Clean, modern card layouts with shadows and rounded corners
- **Responsive Layout**: Optimized for both iOS and Android
- **Smooth Navigation**: Native stack navigation between screens
- **Loading States**: Beautiful loading indicators and error handling

## Architecture

### Tech Stack
- **React Native** with **Expo** for cross-platform development
- **Redux Toolkit** for state management
- **React Navigation** for screen navigation
- **AsyncStorage** for local data persistence
- **Axios** for API calls
- **Lucide React Native** for beautiful icons

### Project Structure
```
Astro-Journal-App/
├── App.js                    # Root component with Redux Provider
├── index.js                  # Expo entry point
├── package.json              # Dependencies and scripts
└── src/
    ├── components/           # Reusable UI components
    │   ├── SignDropdown.js   # Zodiac sign selector
    │   ├── HoroscopeCard.js  # Horoscope display component
    │   └── JournalEditor.js  # Journal writing interface
    ├── screens/              # Main app screens
    │   ├── HomeScreen.js     # Main dashboard with horoscope
    │   └── JournalScreen.js  # Journal management screen
    ├── navigation/           # Navigation configuration
    │   └── AppNavigator.js   # Stack navigator setup
    ├── services/             # External services and APIs
    │   ├── api.js           # Horoscope API integration
    │   └── storage.js       # Local storage utilities
    ├── store/               # Redux store configuration
    │   ├── index.js         # Store setup
    │   └── slices/          # Redux slices
    │       ├── horoscopeSlice.js  # Horoscope state management
    │       └── journalSlice.js    # Journal state management
    ├── hooks/               # Custom React hooks
    │   └── useDebouncedSave.js    # Debounced save functionality
    └── utils/               # Utility functions
        └── date.js          # Date formatting helpers
```

## Getting Started

### Prerequisites
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development) or Android Studio (for Android)

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Run on your preferred platform:
   ```bash
   npm run ios     # iOS Simulator
   npm run android # Android Emulator
   npm run web     # Web browser
   ```

## App Flow

### Home Screen
1. **Header**: Displays app title and current date
2. **Zodiac Selection**: Dropdown to select your zodiac sign
3. **Horoscope Card**: Shows today's horoscope with:
   - Date range and current date
   - Daily description
   - Mood and color tags
   - Compatibility, lucky number, and lucky time
4. **Journal Button**: Navigate to journal writing screen

### Journal Screen
1. **Today's Entry**: Text input for writing today's journal
2. **Previous Entries**: List of all past journal entries
3. **Entry Management**: Delete individual entries with confirmation
4. **Auto-save**: Entries are automatically saved to local storage

## Key Features Implementation

### State Management
- **Redux Toolkit** for predictable state management
- **Async Thunks** for handling API calls and storage operations
- **Normalized State** for efficient data updates

### Data Persistence
- **AsyncStorage** for local data storage
- **JSON Serialization** for complex data structures
- **Error Handling** for storage operations

### API Integration
- **Aztro Horoscope API** for real-time horoscope data
- **Fallback System** with sample data when API fails
- **Timeout Handling** for network requests

### UI/UX Enhancements
- **Loading States** with spinners and progress indicators
- **Error Handling** with user-friendly error messages
- **Smooth Animations** using React Native Animated
- **Responsive Design** that works on all screen sizes

## What You've Built

This is a complete, production-ready mobile application that demonstrates:

1. **Modern React Native Development** with Expo
2. **Professional State Management** using Redux Toolkit
3. **Clean Architecture** with separation of concerns
4. **API Integration** with proper error handling
5. **Local Data Persistence** using AsyncStorage
6. **Beautiful UI Design** with consistent theming
7. **Cross-platform Compatibility** for iOS, Android, and Web

## Horoscope API

The app integrates with the Aztro API (`https://aztro.sameerkumar.website`) to fetch daily horoscopes. The API provides:
- Daily horoscope descriptions
- Mood and color information
- Compatibility details
- Lucky numbers and times
- Date ranges for each zodiac sign

## Journal System

The journaling system supports:
- **Multiple entries per day** with unique IDs
- **Persistent storage** across app sessions
- **Entry deletion** with confirmation dialogs
- **Date-based organization** for easy browsing
- **Auto-save functionality** for seamless writing experience

## Design Philosophy

The app follows a **purple-themed design** with:
- **Primary Color**: #6B46C1 (Purple)
- **Background**: #F8F7FF (Light Purple)
- **Cards**: White with subtle shadows
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent padding and margins throughout

## Future Enhancements

Potential improvements you could add:
- **Push Notifications** for daily horoscope reminders
- **Journal Search** functionality
- **Export/Import** journal entries
- **Dark Mode** support
- **Social Features** for sharing horoscopes
- **Analytics** for journal writing patterns
- **Backup to Cloud** storage services

---
