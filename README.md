# ☀️ SolYield Mobile Migration Hackathon

## Project Description
A React Native mobile app built for SolYield's field technicians. The app helps technicians manage their daily solar farm visits, check in at sites, navigate to locations, and generate performance reports — all from their mobile device.

## Architecture
- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation (Bottom Tabs)

## Features

### ✅ Level 1 - The Connected Technician

#### 📅 Task 1.1 - The Day's Agenda
- Syncs with device's Google Calendar
- Shows upcoming visits for next 7 days
- Displays scheduled solar farm visits from dummy data

#### 📍 Task 1.2 - "I'm Here!" Check-in
- Captures real GPS coordinates
- Validates technician is within 500m of solar farm
- Shows success/failure with exact distance

#### 🗺️ Task 1.3 - Site Navigation
- Lists all assigned solar farm sites
- Shows site capacity and coordinates
- Navigate button opens Google Maps with directions

#### 📋 Task 1.4 - The Report Card
- Bar chart of daily energy generation
- Pie chart of performance breakdown
- Generates and shares PDF report

## Screenshots
(Add screenshots of each screen here)

## Video Walkthrough
(Add link to screen recording here)

## Tech Stack
- React Native + Expo
- TypeScript
- Redux Toolkit
- expo-calendar
- expo-location
- react-native-gifted-charts
- expo-print + expo-sharing