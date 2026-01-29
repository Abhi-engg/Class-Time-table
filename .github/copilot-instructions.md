# Class Timetable - Production-Grade AI Coding Agent Instructions

## Project Overview
React 19 + Vite SPA for student class timetable management with **Firebase backend**, SOLID principles, and production-ready architecture.

## Architecture & Design Patterns

### SOLID Principles Implementation

**Single Responsibility Principle (SRP)**
- Each service class has one reason to change (`AuthService`, `ScheduleService`)
- Repositories handle only data access (`UserRepository`, `ScheduleRepository`)
- Custom hooks manage specific concerns (`useAuth`, `useSchedule`, `useDarkMode`)
- Utilities are focused (`validators.js`, `Logger.js`, `errorHandler.js`)

**Open/Closed Principle (OCP)**
- `BaseRepository` provides extensible template for all repositories
- Service layer can be extended without modifying core logic
- Component composition over modification

**Liskov Substitution Principle (LSP)**
- All repositories extend `BaseRepository` and implement required methods
- Components accept generic props, not implementation-specific details

**Interface Segregation Principle (ISP)**
- Specific PropTypes validation for each component
- Focused hook interfaces (`useSchedule` vs `useAuth`)
- Minimal, targeted service methods

**Dependency Inversion Principle (DIP)**
- `AuthContext` depends on `AuthService` abstraction, not Firebase directly
- Components use hooks, not direct service imports
- Configuration abstracted in `firebase.config.js`

### Design Patterns Used

**Repository Pattern** (`src/repositories/`)
- Abstracts data access layer
- Example: `UserRepository`, `ScheduleRepository` extend `BaseRepository`
- All Firestore operations go through repositories

**Service Layer Pattern** (`src/services/`)
- Business logic separated from data access
- `AuthService` handles authentication logic
- `ScheduleService` manages schedule operations

**Observer Pattern** (Context + Hooks)
- `AuthContext` notifies subscribers of auth state changes
- Firebase `onAuthStateChanged` integrated with React state

**Strategy Pattern** (Validation)
- Different validators for different entities (`userValidator`, `scheduleValidator`)
- Swappable validation strategies

**Error Handling Pattern**
- Custom error classes (`AuthenticationError`, `ValidationError`, `DatabaseError`)
- Centralized error handling in `errorHandler.js`
- Error Boundary catches React errors

## Technology Stack

### Core
- **React 19** with hooks and functional components
- **Vite** for fast development and optimized builds
- **Firebase** (Auth + Firestore) for backend services
- **React Router DOM v7** for routing

### Styling
- **Tailwind CSS v4** with custom theming
- **Framer Motion** for animations
- Dark mode via `class` strategy

### State Management
- **Context API** for global state (auth)
- **Custom Hooks** for feature-specific state

## Project Structure

```
src/
├── config/              # Firebase and app configuration
│   └── firebase.config.js
├── services/            # Business logic layer (Service Pattern)
│   ├── AuthService.js
│   └── ScheduleService.js
├── repositories/        # Data access layer (Repository Pattern)
│   ├── BaseRepository.js
│   ├── UserRepository.js
│   └── ScheduleRepository.js
├── contexts/            # React Context (Observer Pattern)
│   └── AuthContext.jsx
├── hooks/               # Custom hooks (Single Responsibility)
│   ├── useAuth.js
│   ├── useSchedule.js
│   ├── useDarkMode.js
│   ├── useToast.js
│   └── useLocalStorage.js
├── utils/               # Utility functions
│   ├── errors/          # Error handling
│   │   ├── AppError.js
│   │   └── errorHandler.js
│   ├── logger/          # Logging service
│   │   └── Logger.js
│   └── validation/      # Validation logic
│       └── validators.js
├── components/
│   ├── common/          # Reusable components
│   │   ├── ErrorBoundary.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Skeleton.jsx
│   │   └── Toast.jsx
│   ├── layout/          # Layout components
│   └── ui/              # UI-specific components
└── pages/               # Page components
    ├── auth/
    └── dashboard/
```

## Development Workflows

### Firebase Setup
1. Create `.env` file from `.env.example`
2. Add Firebase configuration from Firebase Console
3. Enable Authentication (Email/Password) and Firestore in Firebase
4. Deploy Firestore security rules (see Firebase documentation)

### Running the App
```bash
npm install              # Install dependencies (includes Firebase SDK)
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Production build to dist/
npm run preview          # Preview production build
npm run lint             # Run ESLint
```

### Firebase Configuration
All Firebase config uses environment variables prefixed with `VITE_`:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- etc.

Config validation runs on app initialization to catch missing keys early.

## Code Conventions

### Service Layer Usage
**Always use services, never direct Firebase calls in components:**
```javascript
// ✅ Correct
import authService from '../services/AuthService';
const user = await authService.login(email, password);

// ❌ Wrong
import { signInWithEmailAndPassword } from 'firebase/auth';
const user = await signInWithEmailAndPassword(auth, email, password);
```

### Custom Hooks Pattern
**Components should use hooks, not services directly:**
```javascript
// ✅ Correct
const { currentUser, login, logout } = useAuth();
const { schedules, loading, error } = useSchedule(dayOfWeek);

// ❌ Wrong
import authService from '../services/AuthService';
const user = authService.getCurrentUser();
```

### Error Handling
**All async operations must use try-catch with error handler:**
```javascript
try {
  await someOperation();
} catch (error) {
  const errorInfo = handleError(error);
  setError(errorInfo.message);
  logger.error('Operation failed:', error);
}
```

### PropTypes Required
All components with props **must** include PropTypes validation.

### Component Patterns
- Use arrow functions: `const ComponentName = () => { ... }`
- Export default at end
- Hooks at top, event handlers next, render logic last
- Use custom hooks from `src/hooks/` for shared logic

### Validation
**Always validate input before service calls:**
```javascript
import { userValidator } from '../utils/validation/validators';

// Validate before API call
userValidator.validateRegistration(userData);
const user = await authService.register(userData);
```

## Key Integration Points

### Adding New Features

**1. Add New Service Method:**
```javascript
// src/services/YourService.js
class YourService {
  async yourMethod(params) {
    try {
      // Business logic
      const result = await repository.operation(params);
      logger.info('Operation completed');
      return result;
    } catch (error) {
      logger.error('Operation failed:', error);
      throw error;
    }
  }
}
```

**2. Create Custom Hook:**
```javascript
// src/hooks/useYourFeature.js
export const useYourFeature = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Hook logic using service
  return { data, loading, error, /* methods */ };
};
```

**3. Use in Component:**
```javascript
const YourComponent = () => {
  const { data, loading, error } = useYourFeature();
  
  if (loading) return <LoadingSpinner />;
  if (error) return <div>Error: {error}</div>;
  return <div>{/* Render data */}</div>;
};
```

### Working with Schedule Data

**Schedules are now persisted in Firestore:**
- Create: `scheduleService.createSchedule(data)`
- Read: `scheduleService.getScheduleForDay(userId, dayOfWeek)`
- Update: `scheduleService.updateSchedule(id, updates)`
- Delete: `scheduleService.deleteSchedule(id)`

**Use `useSchedule` hook in components:**
```javascript
const { schedules, loading, error, nextClass, createSchedule } = useSchedule('monday');
```

### Authentication Flow

1. User submits credentials → Component
2. Component calls `useAuth().login(credentials)`
3. `AuthContext` calls `AuthService.login()`
4. `AuthService` uses Firebase Auth
5. On success, creates/updates user in Firestore via `UserRepository`
6. Firebase `onAuthStateChanged` triggers, updating context
7. Protected routes re-evaluate, allowing access

### Dark Mode Implementation

**Now fully implemented with `useDarkMode` hook:**
```javascript
const { isDark, toggleTheme } = useDarkMode();

<button onClick={toggleTheme}>
  {isDark ? 'Light Mode' : 'Dark Mode'}
</button>
```

Theme persists in localStorage and applies `.dark` class to `<html>`.

## Error Handling & Logging

**Centralized Error Handling:**
- All errors go through `handleError()` utility
- Custom error classes for specific scenarios
- Firebase errors translated to user-friendly messages
- Development vs production error messages

**Logging:**
- `logger.info()` - Informational messages
- `logger.warn()` - Warnings
- `logger.error()` - Errors (also sent to tracking in production)
- `logger.debug()` - Debug info (dev only)

**Error Boundary:**
- Wraps entire app in `App.jsx`
- Catches React errors and displays fallback UI
- Shows error details in development mode

## Testing Considerations

- Services and repositories can be mocked for unit tests
- Hooks can be tested with React Testing Library
- Firebase can be replaced with emulators for integration tests
- Validation functions are pure and easily testable

## Security Notes

- **Never commit `.env` file** - use `.env.example` as template
- Firebase security rules must be configured for production
- User input is validated before database operations
- Passwords handled by Firebase Auth (hashed automatically)
- Error messages don't expose sensitive information in production

## Migration from localStorage

The app has been migrated from localStorage to Firebase:
- Old: User data in `localStorage.users`
- New: User data in Firestore `users` collection
- Old: Hardcoded schedules in components
- New: Dynamic schedules in Firestore `schedules` collection

Components should never directly access localStorage for auth/schedule data.
Use `useLocalStorage` hook only for UI preferences (theme, etc.).
