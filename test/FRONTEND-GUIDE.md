# Frontend Setup and Usage Guide

This guide explains how to run and use the React frontend for the Hotel Management System.

## Quick Start

### Option 1: Run Everything Together (Recommended)

The simplest way - Spring Boot automatically builds and serves the React app:

```bash
cd /Users/a0g11x6/test
./start.sh
```

Then open your browser to: **http://localhost:8080**

That's it! The backend and frontend are running together.

### Option 2: Development Mode (Frontend Separate)

For frontend development with hot reload:

**Terminal 1 - Backend:**
```bash
cd /Users/a0g11x6/test
mvn spring-boot:run -s settings.xml
```

**Terminal 2 - Frontend:**
```bash
cd /Users/a0g11x6/test/frontend
npm install
npm start
```

Frontend will open at: **http://localhost:3000**
Backend API at: **http://localhost:8080**

## Using the Application

### 1. Login Page

When you first open the app, you'll see the login page.

**Quick Login Options:**
- Click **"Admin"** button - Logs in as administrator
- Click **"User 1"** button - Logs in as regular user
- Click **"User 2"** button - Logs in as another user

**Manual Login:**
- Enter username and password
- Click "Login"

### 2. Admin Dashboard

After logging in as admin, you'll see:

#### **All Rooms View**
- Grid of all rooms in the system
- Each card shows:
  - Room number and type
  - Capacity and price
  - Description
  - Active/Inactive status

#### **Add New Room**
1. Click **"+ Add New Room"** button
2. Fill in the form:
   - Room Number (e.g., "501")
   - Room Type (dropdown)
   - Price per Night
   - Capacity (number of guests)
   - Description (optional)
   - Active checkbox
3. Click **"Create Room"**
4. Success message appears
5. New room appears in the grid

#### **Edit Room**
1. Click **"Edit Room"** button on any room card
2. Form opens with current details
3. Modify any fields
4. Click **"Update Room"**
5. Success message appears
6. Room card updates

### 3. User Dashboard

After logging in as user, you'll see two tabs:

#### **Search Rooms Tab**

1. **Set Dates:**
   - Pick check-in date
   - Pick check-out date (must be after check-in)
   
2. **Filter (Optional):**
   - Select room type from dropdown
   - Or leave as "All Types"

3. **Search:**
   - Click **"Search Rooms"** button
   - Available rooms appear

4. **View Results:**
   - Each room card shows:
     - Room number and type
     - Price per night
     - Maximum capacity
     - Description

5. **Book a Room:**
   - Click **"Book Now"** on desired room
   - Booking modal opens showing:
     - Room details
     - Check-in/out dates
     - Number of nights
     - Price per night
     - Total price calculation
   - Select number of guests
   - Click **"Confirm Booking"**
   - Success message appears

#### **My Bookings Tab**

1. **View Bookings:**
   - All your bookings are listed
   - Each card shows:
     - Room number
     - Booking ID
     - Check-in and check-out dates
     - Number of guests
     - Total price
     - Status (Confirmed/Cancelled/Completed)
     - Booking date/time

2. **Cancel Booking:**
   - For CONFIRMED bookings:
   - Click **"Cancel Booking"** button
   - Confirm the cancellation
   - Status changes to CANCELLED

3. **Refresh:**
   - Click **"Refresh"** button to update the list

### 4. Navigation

- **Tabs:** Switch between "Search Rooms" and "My Bookings"
- **Logout:** Click "Logout" button in header
- Returns to login page

## Features Demonstration

### Scenario 1: Admin Adding a Room

1. Login as admin (click "Admin" button)
2. Click "+ Add New Room"
3. Enter:
   - Room Number: 999
   - Type: Deluxe
   - Price: 200
   - Capacity: 3
   - Description: Test deluxe room
   - Check "Active"
4. Click "Create Room"
5. See new room in the grid

### Scenario 2: User Booking a Room

1. Login as user1 (click "User 1" button)
2. Go to "Search Rooms" tab
3. Select:
   - Check-in: Tomorrow
   - Check-out: 3 days from now
   - Type: All Types
4. Click "Search Rooms"
5. Click "Book Now" on a room
6. Select number of guests
7. Review total price
8. Click "Confirm Booking"
9. Go to "My Bookings" tab
10. See your new booking

### Scenario 3: Cancelling a Booking

1. In "My Bookings" tab
2. Find a CONFIRMED booking
3. Click "Cancel Booking"
4. Confirm when prompted
5. Status changes to CANCELLED

### Scenario 4: Room Availability

1. User1 books Room 101 for Dec 1-5
2. User2 searches for Dec 3-6
3. Room 101 won't appear (dates overlap)
4. User2 searches for Dec 6-10
5. Room 101 appears (dates don't overlap)

## UI Elements Explained

### Colors

- **Purple (#667eea)**: Primary actions, headers
- **Green (#27ae60)**: Book actions, prices
- **Red (#e74c3c)**: Cancel/delete actions, errors
- **Gray**: Secondary actions, inactive states

### Status Badges

- **Green badge**: Active room / Confirmed booking
- **Red badge**: Inactive room / Cancelled booking
- **Blue badge**: Completed booking

### Messages

- **Green background**: Success messages
- **Red background**: Error messages
- Auto-dismiss after 5 seconds

## Keyboard Shortcuts

- **Enter**: Submit forms
- **Esc**: Close modals
- **Tab**: Navigate form fields

## Mobile Usage

The app is fully responsive:
- Cards stack vertically on mobile
- Forms adapt to screen size
- Touch-friendly buttons
- Scrollable content

## Tips

1. **Check-in dates** must be today or future
2. **Check-out dates** must be after check-in
3. **Number of guests** cannot exceed room capacity
4. **Cannot cancel** past bookings
5. **Room numbers** must be unique
6. **Price and capacity** must be positive numbers

## Common Actions

### Admin: Update Room Price
1. Find the room card
2. Click "Edit Room"
3. Change "Price per Night"
4. Click "Update Room"

### Admin: Deactivate Room
1. Find the room card
2. Click "Edit Room"
3. Uncheck "Active"
4. Click "Update Room"
5. Status badge turns red

### User: Check Total Cost
1. When booking, the modal shows:
   - Nights: Automatically calculated
   - Total Price: Nights × Price per night

### User: Find Cheapest Room
1. Search for your dates
2. Compare prices in room cards
3. Book the one you want

## Troubleshooting

### "Failed to fetch rooms"
- Backend might be down
- Check if http://localhost:8080 is running

### "Room is not available"
- Another user booked it
- Choose different dates or room

### "Login failed"
- Check username and password
- Try quick login buttons

### Page is blank
- Check browser console (F12)
- Refresh the page (Ctrl+R / Cmd+R)

### Bookings not showing
- Click "Refresh" button
- Log out and log back in

## Development

### Run Tests
```bash
cd frontend
npm test
```

### Build for Production
```bash
cd frontend
npm run build
```

### Check for Updates
```bash
cd frontend
npm outdated
```

## File Structure Quick Reference

```
frontend/src/
├── components/
│   ├── Login.js              → Login page
│   ├── admin/
│   │   ├── AdminDashboard.js → Admin home
│   │   └── RoomForm.js       → Add/edit rooms
│   └── user/
│       ├── UserDashboard.js  → User home
│       ├── RoomSearch.js     → Search & book
│       ├── BookingModal.js   → Confirm booking
│       └── BookingList.js    → View bookings
├── services/
│   ├── authService.js        → Login/logout
│   └── apiService.js         → API calls
└── App.js                    → Routing
```

## Need Help?

1. **Check the main README.md** for backend info
2. **Check frontend/README.md** for technical details
3. **Browser console (F12)** shows errors
4. **Network tab** shows API calls

---

Enjoy using the Hotel Management System! 🏨

