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
![WhatsApp Image 2026-02-26 at 19 12 36](https://github.com/user-attachments/assets/be7c8d1f-9d7d-40b4-840a-42ebf645f9de)
![WhatsApp Image 2026-02-26 at 19 12 36 (1)](https://github.com/user-attachments/assets/995c1504-57a3-4eb7-ae7b-9f93e9437cb5)
![WhatsApp Image 2026-02-26 at 19 12 37](https://github.com/user-attachments/assets/4aba928a-788c-4abf-a999-46a2466ad06c)
![WhatsApp Image 2026-02-26 at 19 12 38](https://github.com/user-attachments/assets/7ef026ec-1291-4b11-aa79-e17eeac46b95)

## Video Walkthrough
[Level 1 Demo - SolYield Hackathon](https://youtube.com/shorts/MuD-NgnKg5Q?si=9RYzLQ13CP_daLeN)


## Tech Stack
- React Native + Expo
- TypeScript
- Redux Toolkit
- expo-calendar
- expo-location
- react-native-gifted-charts
- expo-print + expo-sharing
