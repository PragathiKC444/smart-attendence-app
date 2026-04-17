# Smart Attendance Android App

This is a Kotlin-based Android application using MVVM architecture and Room Database.

## Project Structure
- `data/`: Contains Room Database entities, DAO, and Repository.
- `ui/`: Contains Activities and Adapters.
- `viewmodel/`: Contains the AttendanceViewModel.
- `utils/`: Constants and utility classes.
- `res/layout/`: XML layout files.

## How to Run in Android Studio
1. Open Android Studio.
2. Select "Open an Existing Project".
3. Navigate to this `android/` directory and select it.
4. Wait for Gradle to sync.
5. Run the app on an Emulator or physical device.

## Features
- Login System (Teacher/Student)
- Teacher Dashboard: Mark Attendance, View Records
- Student Dashboard: View Personal Attendance
- Face Capture: Uses Camera API for capturing student photos during attendance.
- Local Storage: Uses Room Database for offline-first data management.

## Tech Stack
- Language: Kotlin
- Architecture: MVVM
- Database: Room
- UI: XML Layouts + Material Design
- Components: LiveData, ViewModel, ViewBinding
