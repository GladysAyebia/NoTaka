````markdown name=project_roadmap.md
# Project Roadmap: Inclusive Note-Taking Mobile App (Expo + Firebase)

## Phase 1: Project Setup & Planning
- Define app requirements and user stories (as described above).
- Choose tech stack: Expo (React Native), Firebase (Auth & Firestore), supporting libraries (e.g., react-navigation, expo-av, react-native-paper).
- Set up code repository (GitHub).
- Set up CI/CD for Expo (optional).

## Phase 2: Boilerplate & Core Infrastructure
- Initialize Expo project.
- Set up basic folder structure (components, screens, utils, etc).
- Integrate Firebase SDKs (Auth, Firestore, Storage).
- Set up navigation (react-navigation).
- Implement theme management (light/dark mode toggle, context/provider).
- Configure state management (e.g., Context API or Redux).

## Phase 3: Authentication
- Create sign up, login, and password reset screens.
- Integrate Firebase Authentication (email/password, Google, Apple, etc.).
- Handle authenticated and guest navigation flows.

## Phase 4: Note CRUD System
- Design Firestore schema for notes and folders (users/{userId}/folders, users/{userId}/notes).
- Implement dashboard:
  - Display all folders and notes.
  - Show recently opened notes.
- Create folder creation and management UI.
- Implement note creation, editing, and deletion.
- Allow moving notes into folders.
- Sync notes in real-time with Firestore.

## Phase 5: Note Editor Features
- Build a rich text editor (formatting: bold, italic, underline, lists, headings, etc.).
  - Use libraries like `react-native-rich-editor` or similar.
- Add voice recording and transcription:
  - Use `expo-av` for recording.
  - Integrate speech-to-text (Google Speech API, Expo speech, or third-party).
  - Allow inserting transcribed text into notes.
- Add image support (insert images into notes, use device camera/gallery).

## Phase 6: Theming & Accessibility
- Ensure full light/dark mode support.
- Use accessible color schemes and font sizes.
- Add screen reader support and proper accessibility props.
- Test for keyboard navigation and focus management.

## Phase 7: File Management & Exporting
- Allow downloading notes as:
  - DOCX (use `docx` npm package)
  - PDF (use `expo-print` or `react-native-pdf`)
  - PNG (render note to image, use `react-native-view-shot`)
- Implement export options in note view.

## Phase 8: Polish & Dashboard Enhancements
- Track recently opened notes (last opened timestamp).
- Show preview/snippet on dashboard.
- Implement search and filter for notes/folders.
- Add user settings (account, theme, export options).

## Phase 9: Testing & QA
- Write unit and integration tests for components and screens.
- Test authentication, note CRUD, formatting, and export features.
- Perform accessibility and UX testing.

## Phase 10: Deployment & Launch
- Configure app icons, splash screens, and manifest.
- Set up build process for Android and iOS (Expo EAS Build).
- Publish to Google Play and Apple App Store.
- Prepare documentation (user guide, FAQ).

---

### Potential Libraries & Tools
- Expo (React Native, expo-av, expo-print, expo-file-system, react-navigation)
- Firebase (Auth, Firestore, Storage)
- react-native-paper or react-native-elements (UI components)
- react-native-rich-editor (rich text editing)
- docx, react-native-html-to-pdf, react-native-view-shot (exports)
- react-native-fs (file system access)
- i18n-js (localization, if needed)

---

**Tip:** Each phase can be further broken down into sprints/tasks for agile development.
````
