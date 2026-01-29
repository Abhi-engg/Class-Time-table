# Quick Reference - Firebase Integration

## Project Information
- **Firebase Project**: timetable-180f8
- **Region**: Not specified (default: us-central1)
- **SDK**: Firebase v9+ (Modular)

## File Locations

### Configuration
- **Config File**: `src/config/firebase.config.js` - Initialize Firebase
- **Environment**: `.env` - Firebase credentials (DO NOT COMMIT)
- **Services**: 
  - `src/services/AuthService.js` - Auth operations
  - `src/services/ScheduleService.js` - Schedule operations

### Repositories
- **Base**: `src/repositories/BaseRepository.js`
- **Users**: `src/repositories/UserRepository.js`
- **Schedules**: `src/repositories/ScheduleRepository.js`

### Hooks
- **Auth**: `src/hooks/useAuth.js`
- **Schedule**: `src/hooks/useSchedule.js`

## Common Operations

### Register User
```javascript
import { useAuth } from './hooks/useAuth';

const { register } = useAuth();

await register({
  email: 'user@example.com',
  password: 'password123',
  firstName: 'John',
  lastName: 'Doe',
  department: 'Computer Science',
  year: '2nd Year',
  className: 'CSE-A',
  rollNumber: '12345'
});
```

### Login User
```javascript
const { login } = useAuth();

await login({
  email: 'user@example.com',
  password: 'password123'
});
```

### Get Current User
```javascript
const { currentUser, isAuthenticated } = useAuth();

if (isAuthenticated) {
  console.log('User:', currentUser.email);
}
```

### Fetch Schedules
```javascript
import { useSchedule } from './hooks/useSchedule';

const { schedules, loading, error } = useSchedule('monday');

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;

schedules.forEach(schedule => {
  console.log(`${schedule.time}: ${schedule.subject}`);
});
```

### Create Schedule
```javascript
const { createSchedule } = useSchedule();

await createSchedule({
  dayOfWeek: 'monday',
  time: '9:00 AM',
  subject: 'Mathematics',
  room: '101',
  type: 'Lecture',
  teacher: 'Dr. Smith'
});
```

### Update Schedule
```javascript
const { updateSchedule } = useSchedule();

await updateSchedule(scheduleId, {
  subject: 'Physics',
  room: '102'
});
```

### Delete Schedule
```javascript
const { deleteSchedule } = useSchedule();

await deleteSchedule(scheduleId);
```

### Logout User
```javascript
const { logout } = useAuth();

await logout();
```

## Error Handling

All operations throw errors that can be caught:

```javascript
try {
  await login({ email, password });
} catch (error) {
  // Error messages are user-friendly
  console.error(error.message);
  // For debugging:
  console.error(error.code);
}
```

### Common Error Codes
- `auth/user-not-found` - User doesn't exist
- `auth/wrong-password` - Incorrect password
- `auth/email-already-in-use` - Email already registered
- `auth/weak-password` - Password < 6 chars
- `auth/too-many-requests` - Too many failed attempts
- `auth/network-request-failed` - Network error

## Testing in Firestore Console

### View Users
1. Go to Firebase Console → Firestore Database
2. Click **users** collection
3. You should see registered users with all their data

### View Schedules
1. Go to Firebase Console → Firestore Database
2. Click **schedules** collection
3. You should see created schedules with dayOfWeek, time, subject, etc.

### Test Queries
Click on any collection and use the query builder to:
- Filter by userId
- Filter by dayOfWeek
- Filter by department

## Monitoring

### View Authentication Events
1. Firebase Console → Authentication
2. See all registered users
3. Check sign-in methods and creation dates

### View Firestore Activity
1. Firebase Console → Firestore Database → Usage
2. Monitor read/write operations
3. Check data storage size

### View Error Logs
1. Browser Console (F12)
2. Check for any Firebase errors
3. Use Logger service: `import logger from './utils/logger/Logger'`

## Build & Deploy

### Local Development
```bash
npm run dev        # Start on http://localhost:5173
npm run lint       # Check code quality
npm run build      # Create optimized build
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy --only hosting
```

## Performance Tips

1. **Use Indexes**: Firestore will suggest indexes for queries
2. **Cache Schedules**: Use hooks which cache data
3. **Optimize Queries**: Only fetch data you need
4. **Monitor Usage**: Check Firebase Console usage metrics
5. **Use Security Rules**: Prevent unauthorized queries

## Security Checklist

- ✅ `.env` file is in `.gitignore`
- ✅ Never log sensitive data with Logger
- ✅ Validate all user input before sending to database
- ✅ Use appropriate Firestore security rules
- ✅ Enable MFA for Firebase Console access
- ✅ Monitor unusual database activity
- ✅ Keep Firebase SDK updated

## Documentation Links

- **Firebase Web Setup**: https://firebase.google.com/docs/web/setup
- **Firebase Auth**: https://firebase.google.com/docs/auth/web/start
- **Firestore**: https://firebase.google.com/docs/firestore/quickstart
- **Security Rules**: https://firebase.google.com/docs/firestore/security/start
- **React + Firebase**: https://firebase.google.com/docs/web/frameworks-5
- **API Reference**: https://firebase.google.com/docs/reference/js

---

**Project Status**: Ready to run! ✅
