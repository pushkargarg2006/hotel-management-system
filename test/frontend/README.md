# Hotel Management System - React Frontend

A modern, responsive React frontend for the Hotel Management System.

## Features

### Admin Features
- 🏨 **Room Management Dashboard**
  - View all rooms with details
  - Add new rooms with validation
  - Edit existing rooms
  - Toggle room active/inactive status

### User Features
- 🔍 **Room Search**
  - Search by check-in/check-out dates
  - Filter by room type
  - View available rooms with pricing
- 📅 **Booking Management**
  - Book available rooms
  - View all personal bookings
  - Cancel bookings
  - Real-time availability checking

### General Features
- 🔐 **Authentication**
  - Login with username/password
  - Quick login buttons for demo accounts
  - Role-based access (Admin/User)
  - Protected routes
- 🎨 **Modern UI**
  - Clean, responsive design
  - Smooth animations
  - Mobile-friendly
  - Intuitive navigation

## Technology Stack

- **React 18.2** - UI framework
- **React Router 6** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling (no external CSS framework for simplicity)

## Project Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.js    # Admin main view
│   │   │   ├── AdminDashboard.css
│   │   │   ├── RoomForm.js          # Add/Edit room form
│   │   │   └── RoomForm.css
│   │   ├── user/
│   │   │   ├── UserDashboard.js     # User main view
│   │   │   ├── UserDashboard.css
│   │   │   ├── RoomSearch.js        # Search & book rooms
│   │   │   ├── RoomSearch.css
│   │   │   ├── BookingModal.js      # Booking confirmation
│   │   │   ├── BookingModal.css
│   │   │   ├── BookingList.js       # View bookings
│   │   │   └── BookingList.css
│   │   ├── Login.js                 # Login page
│   │   ├── Login.css
│   │   └── ProtectedRoute.js        # Route guard
│   ├── services/
│   │   ├── authService.js           # Authentication logic
│   │   └── apiService.js            # API calls
│   ├── App.js                       # Main app with routing
│   ├── index.js                     # Entry point
│   └── index.css                    # Global styles
├── package.json                     # Dependencies
└── README.md                        # This file
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm (or use the integrated Maven build)

### Option 1: Run with Backend (Integrated)

The React app is automatically built and served by Spring Boot:

```bash
# From project root
cd /Users/a0g11x6/test
mvn clean install -s settings.xml
mvn spring-boot:run -s settings.xml

# Or use the startup script
./start.sh
```

Then open: http://localhost:8080

### Option 2: Development Mode (Separate)

Run React development server separately from backend:

```bash
# Terminal 1 - Start backend
cd /Users/a0g11x6/test
mvn spring-boot:run -s settings.xml

# Terminal 2 - Start React dev server
cd /Users/a0g11x6/test/frontend
npm install
npm start
```

React dev server: http://localhost:3000
Backend API: http://localhost:8080

The React app is configured to proxy API calls to the backend.

## Default Accounts

Click the quick login buttons or use these credentials:

| Username | Password  | Role  |
|----------|-----------|-------|
| admin    | admin123  | Admin |
| user1    | user123   | User  |
| user2    | user123   | User  |

## Features in Detail

### Admin Dashboard

1. **View All Rooms**
   - Grid view of all rooms
   - Status indicators (Active/Inactive)
   - Room details at a glance

2. **Add New Room**
   - Click "Add New Room"
   - Fill in room details
   - Validation for all fields
   - Success/error notifications

3. **Edit Room**
   - Click "Edit Room" on any room card
   - Modify room details
   - Update or cancel changes

### User Dashboard

**Search Rooms Tab:**
1. Select check-in and check-out dates
2. Optionally filter by room type
3. Click "Search Rooms"
4. Browse available rooms
5. Click "Book Now" on desired room
6. Confirm booking details
7. Submit booking

**My Bookings Tab:**
1. View all your bookings
2. See booking details (dates, price, status)
3. Cancel upcoming bookings
4. Status indicators (Confirmed/Cancelled/Completed)

## API Integration

The frontend communicates with the Spring Boot backend using Axios:

### Authentication
- HTTP Basic Authentication
- Credentials stored in localStorage
- Auto-redirect on 401 errors

### API Endpoints Used

**Admin:**
- `POST /api/admin/rooms` - Create room
- `PUT /api/admin/rooms/{id}` - Update room
- `GET /api/admin/rooms/{id}` - Get room

**User:**
- `GET /api/user/rooms` - Get all rooms
- `POST /api/user/rooms/search` - Search available rooms
- `GET /api/user/rooms/{id}/availability` - Check availability
- `POST /api/user/bookings` - Create booking
- `GET /api/user/bookings` - Get user bookings
- `PUT /api/user/bookings/{id}/cancel` - Cancel booking

## Building for Production

### Manual Build

```bash
cd frontend
npm run build
```

This creates an optimized production build in `frontend/build/`.

### Integrated Build (Maven)

The Maven build automatically:
1. Installs Node.js and npm
2. Installs dependencies
3. Builds the React app
4. Copies build to Spring Boot static resources

```bash
mvn clean install -s settings.xml
```

## Development

### Adding New Features

1. **New Component**
   ```bash
   cd frontend/src/components
   # Create YourComponent.js and YourComponent.css
   ```

2. **New API Call**
   - Add function to `services/apiService.js`
   - Use in component with try-catch

3. **New Route**
   - Add route in `App.js`
   - Use `<ProtectedRoute>` if auth required

### Code Style

- Functional components with hooks
- CSS modules for component-specific styles
- Async/await for API calls
- Error handling with user-friendly messages

## Troubleshooting

### Port Already in Use

Development server uses port 3000. If it's in use:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Backend Connection Issues

Ensure backend is running on port 8080:
```bash
# Check if backend is running
curl http://localhost:8080/api/user/rooms -u user1:user123
```

### Build Fails

Clear npm cache and reinstall:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors

The backend WebConfig allows requests from `http://localhost:3000`.
If using different port, update `WebConfig.java`.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Code splitting for faster loads
- Lazy loading of routes
- Optimized production build
- Minimal dependencies

## Security

- No passwords stored (only base64 credentials)
- Protected routes with authentication checks
- Role-based access control
- Auto-logout on 401 responses

## Future Enhancements

- [ ] JWT token authentication
- [ ] Image upload for rooms
- [ ] Advanced search filters
- [ ] Date picker component
- [ ] Real-time availability updates
- [ ] Email notifications
- [ ] User profile management
- [ ] Dark mode
- [ ] Internationalization (i18n)
- [ ] Unit tests with Jest
- [ ] E2E tests with Cypress

## License

This project is for educational purposes.

## Support

For issues related to the frontend:
1. Check the browser console for errors
2. Verify backend is running
3. Check network tab for failed API calls
4. Review the main project README.md

---

**Happy Coding!** 🚀

