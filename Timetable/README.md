# Class Timetable - Production-Grade React App

A modern, production-ready student timetable management system built with React 19, Vite, Firebase, and SOLID principles.

## 🚀 Features

- **Firebase Authentication** - Secure user authentication with email/password
- **Firestore Database** - Real-time schedule management
- **SOLID Architecture** - Clean, maintainable codebase following SOLID principles
- **Design Patterns** - Repository, Service Layer, Strategy, and Observer patterns
- **Dark Mode** - Fully implemented with persistence
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Error Handling** - Comprehensive error boundaries and logging
- **Type Safety** - PropTypes validation on all components

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account and project

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Class-Time-table-/Timetable
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   
   Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```
   
   Add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Set up Firebase**
   
   - Enable **Email/Password** authentication in Firebase Console
   - Create Firestore database in Firebase Console
   - Deploy security rules (example rules below)

5. **Run the development server**
   ```bash
   npm run dev
   ```

## 🏗️ Architecture

### SOLID Principles

- **Single Responsibility** - Each class/component has one reason to change
- **Open/Closed** - Extensible through composition, not modification
- **Liskov Substitution** - Implementations are interchangeable
- **Interface Segregation** - Focused, minimal interfaces
- **Dependency Inversion** - Depend on abstractions, not concretions

### Design Patterns

- **Repository Pattern** - Data access abstraction (`src/repositories/`)
- **Service Layer** - Business logic separation (`src/services/`)
- **Observer Pattern** - State management with Context API
- **Strategy Pattern** - Validation strategies (`src/utils/validation/`)
- **Error Handling** - Custom error classes and centralized handling

### Project Structure

```
src/
├── config/              # Configuration (Firebase, etc.)
├── services/            # Business logic layer
├── repositories/        # Data access layer
├── contexts/            # React Context providers
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
│   ├── errors/          # Error handling
│   ├── logger/          # Logging service
│   └── validation/      # Input validation
├── components/
│   ├── common/          # Reusable components
│   ├── layout/          # Layout components
│   └── ui/              # UI components
└── pages/               # Page components
```

## 🔥 Firebase Setup

### Authentication

Enable Email/Password authentication in Firebase Console:
1. Go to Authentication → Sign-in method
2. Enable "Email/Password"

### Firestore Collections

**users** collection:
```javascript
{
  uid: string,
  email: string,
  firstName: string,
  lastName: string,
  name: string,
  department: string,
  year: string,
  className: string,
  rollNumber: string,
  accountStatus: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

**schedules** collection:
```javascript
{
  userId: string,
  dayOfWeek: string, // 'monday', 'tuesday', etc.
  time: string,      // '9:00 AM'
  subject: string,
  room: string,
  type: string,      // 'Lecture', 'Lab', 'break'
  teacher: string,
  department: string,
  year: string,
  className: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Security Rules

Example Firestore security rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;
      allow update: if request.auth != null && request.auth.uid == userId;
    }
    
    // Schedules collection
    match /schedules/{scheduleId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

## 🎯 Usage

### Authentication

```javascript
import { useAuth } from './hooks/useAuth';

const MyComponent = () => {
  const { login, register, logout, currentUser } = useAuth();
  
  const handleLogin = async () => {
    try {
      await login({ email, password });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };
};
```

### Schedule Management

```javascript
import { useSchedule } from './hooks/useSchedule';

const ScheduleComponent = () => {
  const { schedules, loading, error, createSchedule } = useSchedule('monday');
  
  if (loading) return <LoadingSpinner />;
  if (error) return <div>Error: {error}</div>;
  
  return <div>{/* Render schedules */}</div>;
};
```

### Dark Mode

```javascript
import { useDarkMode } from './hooks/useDarkMode';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useDarkMode();
  
  return (
    <button onClick={toggleTheme}>
      {isDark ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
};
```

## 📦 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Lint code with ESLint
```

## 🧪 Testing

The architecture supports easy testing:
- Services can be mocked for unit tests
- Repositories can use Firebase emulators
- Hooks can be tested with React Testing Library
- Validation functions are pure and easily testable

## 📝 Code Style

- **Components**: Arrow functions with default export
- **Hooks**: Placed at component top
- **Error Handling**: Try-catch with centralized error handler
- **Validation**: Before all service calls
- **PropTypes**: Required for all components with props
- **Logging**: Use Logger service, not console.log

## 🚧 Roadmap

- [ ] Unit and integration tests
- [ ] Exam schedule management
- [ ] Calendar integration  
- [ ] Push notifications
- [ ] Schedule export (PDF, iCal)
- [ ] Admin dashboard
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)

## 🤝 Contributing

1. Follow SOLID principles
2. Use appropriate design patterns
3. Add PropTypes to all components
4. Include error handling
5. Write clean, documented code
6. Test your changes

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React team for React 19
- Firebase team for backend services
- Tailwind CSS for styling
- Framer Motion for animations

---

**Note**: This is a production-grade application following best practices. Always secure your Firebase credentials and never commit the `.env` file.

