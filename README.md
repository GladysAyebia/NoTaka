# NoTaka Mobile app

A modern, inclusive, and feature-rich note-taking mobile application built with [Expo](https://expo.dev/) (React Native) and [Firebase](https://firebase.google.com/) for authentication and data storage. This app is designed to be accessible and user-friendly for everyone, supporting both light and dark modes, voice recording, rich text editing, easy organization with folders, and multiple export options.

---

## ✨ Features

- **Light & Dark Mode:** Seamless theme switching for accessibility and comfort.
- **Firebase Authentication:** Secure sign up, login, and user management.
- **Note CRUD:** Create, edit, format, and delete notes.
- **Rich Text Editing:** Bold, italic, lists, headings, and more.
- **Voice Recording & Transcription:** Record audio and transcribe directly into your notes.
- **Dashboard:** View, search, and filter folders and notes. See recently opened notes.
- **Folders:** Organize notes into folders for better management.
- **Export Notes:** Download notes as `.docx`, `.pdf`, or `.png`.
- **Accessibility:** Screen reader support, proper contrast, and large touch targets.
- **Real-time Sync:** Notes and folders update instantly across devices.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Firebase Project](https://firebase.google.com/docs/projects/learn-more)

### Installation

1. **Clone the repo:**
   ```bash
   git clone https://github.com/GladysAyebia/note-taking-app.git
   cd note-taking-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Firebase:**
   - Create a new Firebase project.
   - Enable Email/Password authentication.
   - Create a `firebaseConfig.js` file in the project root and add your Firebase config.

4. **Run the app:**
   ```bash
   expo start
   ```

---

## 🗂️ Project Structure

```
.
├── components/
├── screens/
├── navigation/
├── utils/
├── firebaseConfig.js
├── App.js
└── ...
```

---

## 🛠️ Main Dependencies

- **Expo (React Native)**
- **Firebase (Auth, Firestore, Storage)**
- **react-navigation** (navigation)
- **react-native-paper** or similar (UI components)
- **expo-av** (audio recording)
- **react-native-rich-editor** (rich text)
- **docx**, **expo-print**, **react-native-view-shot** (exports)

---

## 📅 Roadmap

See [`project_roadmap.md`](./project_roadmap.md) for a detailed breakdown of milestones and features.

---

## 🤝 Contributing

Contributions are welcome! Please open issues or submit pull requests.

---

## 📄 License

MIT License

---

**Made with ❤️ using Expo & Firebase**
