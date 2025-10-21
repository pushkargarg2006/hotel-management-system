# API Testing Examples

This file contains ready-to-use API examples for testing the Hotel Management System.

## Quick Start Testing Guide

### 1. Admin Operations

#### Login Credentials
- Username: `admin`
- Password: `admin123`

#### Test 1: View a Room
```bash
curl -X GET http://localhost:8080/api/admin/rooms/1 \
  -u admin:admin123
```

#### Test 2: Create a New Room
```bash
curl -X POST http://localhost:8080/api/admin/rooms \
  -u admin:admin123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomNumber": "501",
    "roomType": "Executive",
    "pricePerNight": 300.00,
    "capacity": 2,
    "description": "Executive room with workspace",
    "isActive": true
  }'
```

#### Test 3: Update a Room
```bash
curl -X PUT http://localhost:8080/api/admin/rooms/1 \
  -u admin:admin123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomNumber": "101",
    "roomType": "Single Premium",
    "pricePerNight": 120.00,
    "capacity": 1,
    "description": "Updated single room with premium amenities",
    "isActive": true
  }'
```

---

### 2. User Operations

#### Login Credentials
- Username: `user1` or `user2`
- Password: `user123`

#### Test 4: View All Available Rooms
```bash
curl -X GET http://localhost:8080/api/user/rooms \
  -u user1:user123
```

#### Test 5: Search Available Rooms for Specific Dates
```bash
curl -X POST http://localhost:8080/api/user/rooms/search \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "checkInDate": "2025-11-01",
    "checkOutDate": "2025-11-05"
  }'
```

#### Test 6: Search Available Rooms by Type
```bash
curl -X POST http://localhost:8080/api/user/rooms/search \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "checkInDate": "2025-11-01",
    "checkOutDate": "2025-11-05",
    "roomType": "Double"
  }'
```

#### Test 7: Check Room Availability
```bash
curl -X GET "http://localhost:8080/api/user/rooms/3/availability?checkInDate=2025-11-01&checkOutDate=2025-11-05" \
  -u user1:user123
```

#### Test 8: Create a Booking
```bash
curl -X POST http://localhost:8080/api/user/bookings \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": 3,
    "checkInDate": "2025-11-01",
    "checkOutDate": "2025-11-05",
    "numberOfGuests": 2
  }'
```

#### Test 9: View All User Bookings
```bash
curl -X GET http://localhost:8080/api/user/bookings \
  -u user1:user123
```

#### Test 10: View Specific Booking
```bash
curl -X GET http://localhost:8080/api/user/bookings/1 \
  -u user1:user123
```

#### Test 11: Cancel a Booking
```bash
curl -X PUT http://localhost:8080/api/user/bookings/1/cancel \
  -u user1:user123
```

---

## Testing Workflow Example

Here's a complete workflow to test the system:

### Step 1: Admin adds a new room
```bash
curl -X POST http://localhost:8080/api/admin/rooms \
  -u admin:admin123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomNumber": "999",
    "roomType": "Test Room",
    "pricePerNight": 150.00,
    "capacity": 2,
    "description": "Test room for workflow",
    "isActive": true
  }'
```

### Step 2: User searches for available rooms
```bash
curl -X POST http://localhost:8080/api/user/rooms/search \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "checkInDate": "2025-12-01",
    "checkOutDate": "2025-12-05"
  }'
```

### Step 3: User checks specific room availability
Replace `{roomId}` with an actual room ID from previous response
```bash
curl -X GET "http://localhost:8080/api/user/rooms/{roomId}/availability?checkInDate=2025-12-01&checkOutDate=2025-12-05" \
  -u user1:user123
```

### Step 4: User creates a booking
Replace `{roomId}` with an actual room ID
```bash
curl -X POST http://localhost:8080/api/user/bookings \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": {roomId},
    "checkInDate": "2025-12-01",
    "checkOutDate": "2025-12-05",
    "numberOfGuests": 2
  }'
```

### Step 5: User views their bookings
```bash
curl -X GET http://localhost:8080/api/user/bookings \
  -u user1:user123
```

### Step 6: User cancels the booking
Replace `{bookingId}` with the actual booking ID from previous response
```bash
curl -X PUT http://localhost:8080/api/user/bookings/{bookingId}/cancel \
  -u user1:user123
```

### Step 7: Verify room is available again
```bash
curl -X GET "http://localhost:8080/api/user/rooms/{roomId}/availability?checkInDate=2025-12-01&checkOutDate=2025-12-05" \
  -u user1:user123
```

---

## Testing Edge Cases

### Test: Overlapping Bookings (Should Fail)

1. Create first booking:
```bash
curl -X POST http://localhost:8080/api/user/bookings \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": 1,
    "checkInDate": "2025-12-10",
    "checkOutDate": "2025-12-15",
    "numberOfGuests": 1
  }'
```

2. Try to create overlapping booking (should fail):
```bash
curl -X POST http://localhost:8080/api/user/bookings \
  -u user2:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": 1,
    "checkInDate": "2025-12-12",
    "checkOutDate": "2025-12-17",
    "numberOfGuests": 1
  }'
```

### Test: Past Date Booking (Should Fail)
```bash
curl -X POST http://localhost:8080/api/user/bookings \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": 1,
    "checkInDate": "2020-01-01",
    "checkOutDate": "2020-01-05",
    "numberOfGuests": 1
  }'
```

### Test: Exceeding Room Capacity (Should Fail)
```bash
curl -X POST http://localhost:8080/api/user/bookings \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": 1,
    "checkInDate": "2025-12-01",
    "checkOutDate": "2025-12-05",
    "numberOfGuests": 10
  }'
```

### Test: Unauthorized Access (Should Fail)
Try to access admin endpoint with user credentials:
```bash
curl -X POST http://localhost:8080/api/admin/rooms \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomNumber": "999",
    "roomType": "Test",
    "pricePerNight": 100.00,
    "capacity": 1,
    "description": "Should fail",
    "isActive": true
  }'
```

---

## Using Postman

### Import as Collection

1. Open Postman
2. Create a new collection named "Hotel Management"
3. Add requests with the following details:

#### Authorization Setup
- Type: Basic Auth
- Username: admin / user1 / user2
- Password: admin123 / user123

#### Save different environments:
- Admin Environment: username=admin, password=admin123
- User1 Environment: username=user1, password=user123
- User2 Environment: username=user2, password=user123

---

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "data": null
}
```

---

## Notes

- All dates should be in ISO format: `YYYY-MM-DD`
- Replace `{roomId}` and `{bookingId}` with actual IDs from responses
- The total price is automatically calculated: `pricePerNight × numberOfNights`
- Cancelled bookings don't affect room availability
- Users can only view and cancel their own bookings

