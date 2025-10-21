# Hotel Management System

A comprehensive hotel management system built with Spring Boot that provides role-based access control for managing hotel rooms and bookings.

## Features

### Admin Features
- Add new rooms
- Edit existing rooms
- View room details

### User Features
- Search available rooms by date and room type
- Check room availability for specific dates
- Book rooms
- View all bookings
- Cancel bookings

### Security
- Spring Security authentication using HTTP Basic Auth
- Role-based access control (ADMIN and USER roles)
- Password encryption using BCrypt

## Technology Stack

### Backend
- **Java**: 17
- **Spring Boot**: 3.1.5
- **Spring Security**: Authentication and Authorization
- **Spring Data JPA**: Database operations
- **H2 Database**: In-memory database
- **Lombok**: Reduce boilerplate code
- **Maven**: Dependency management

### Frontend
- **React**: 18.2.0
- **React Router**: 6.16.0
- **Axios**: HTTP client
- **CSS3**: Modern styling

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

## Getting Started

### 1. Clone or Navigate to the Project Directory

```bash
cd /Users/a0g11x6/test
```

### 2. Build the Project

```bash
mvn clean install
```

### 3. Run the Application

```bash
mvn spring-boot:run -s settings.xml
```

Or use the startup script:
```bash
./start.sh
```

The application will start on `http://localhost:8080`

**Note:** The first build will take longer as it builds the React frontend.

## Accessing the Application

### Web Interface (React Frontend)
Open your browser and navigate to: **http://localhost:8080**

The modern React UI provides:
- Beautiful login page with quick login buttons
- Admin dashboard for room management
- User dashboard for searching and booking rooms
- Responsive design that works on all devices

For detailed UI usage, see [FRONTEND-GUIDE.md](FRONTEND-GUIDE.md)

### API Access (Direct)
You can also access the REST API directly at: **http://localhost:8080/api/**

For API examples, see [API-EXAMPLES.md](API-EXAMPLES.md)

## Default Users

The application comes with pre-configured users:

| Username | Password  | Role  |
|----------|-----------|-------|
| admin    | admin123  | ADMIN |
| user1    | user123   | USER  |
| user2    | user123   | USER  |

## Default Rooms

The application initializes with 8 sample rooms:
- 2 Single rooms (Capacity: 1, Price: $100/night)
- 2 Double rooms (Capacity: 2, Price: $150/night)
- 2 Suite rooms (Capacity: 4, Price: $250/night)
- 2 Deluxe rooms (Capacity: 3, Price: $200/night)

## API Endpoints

### Authentication
All endpoints require HTTP Basic Authentication. Include credentials in the request headers.

### Admin Endpoints (Role: ADMIN)

#### Create Room
```bash
POST /api/admin/rooms
Authorization: Basic admin:admin123
Content-Type: application/json

{
  "roomNumber": "501",
  "roomType": "Deluxe",
  "pricePerNight": 200.00,
  "capacity": 3,
  "description": "Luxury deluxe room with ocean view",
  "isActive": true
}
```

#### Update Room
```bash
PUT /api/admin/rooms/{roomId}
Authorization: Basic admin:admin123
Content-Type: application/json

{
  "roomNumber": "501",
  "roomType": "Premium Deluxe",
  "pricePerNight": 250.00,
  "capacity": 3,
  "description": "Updated luxury deluxe room",
  "isActive": true
}
```

#### Get Room by ID
```bash
GET /api/admin/rooms/{roomId}
Authorization: Basic admin:admin123
```

### User Endpoints (Role: USER or ADMIN)

#### Get All Active Rooms
```bash
GET /api/user/rooms
Authorization: Basic user1:user123
```

#### Search Available Rooms
```bash
POST /api/user/rooms/search
Authorization: Basic user1:user123
Content-Type: application/json

{
  "checkInDate": "2025-11-01",
  "checkOutDate": "2025-11-05",
  "roomType": "Double"
}
```

Note: `roomType` is optional. If not provided, all available rooms will be returned.

#### Check Room Availability
```bash
GET /api/user/rooms/{roomId}/availability?checkInDate=2025-11-01&checkOutDate=2025-11-05
Authorization: Basic user1:user123
```

#### Create Booking
```bash
POST /api/user/bookings
Authorization: Basic user1:user123
Content-Type: application/json

{
  "roomId": 1,
  "checkInDate": "2025-11-01",
  "checkOutDate": "2025-11-05",
  "numberOfGuests": 2
}
```

#### Get User Bookings
```bash
GET /api/user/bookings
Authorization: Basic user1:user123
```

#### Get Booking by ID
```bash
GET /api/user/bookings/{bookingId}
Authorization: Basic user1:user123
```

#### Cancel Booking
```bash
PUT /api/user/bookings/{bookingId}/cancel
Authorization: Basic user1:user123
```

## Example API Usage with cURL

### Admin: Create a Room
```bash
curl -X POST http://localhost:8080/api/admin/rooms \
  -u admin:admin123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomNumber": "503",
    "roomType": "Suite",
    "pricePerNight": 300.00,
    "capacity": 4,
    "description": "Presidential suite",
    "isActive": true
  }'
```

### User: Search Available Rooms
```bash
curl -X POST http://localhost:8080/api/user/rooms/search \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "checkInDate": "2025-11-01",
    "checkOutDate": "2025-11-05"
  }'
```

### User: Create a Booking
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

### User: Check Room Availability
```bash
curl -X GET "http://localhost:8080/api/user/rooms/1/availability?checkInDate=2025-11-01&checkOutDate=2025-11-05" \
  -u user1:user123
```

### User: Cancel Booking
```bash
curl -X PUT http://localhost:8080/api/user/bookings/1/cancel \
  -u user1:user123
```

## Business Rules

### Room Availability
- A room is considered available if it has no CONFIRMED bookings that overlap with the requested dates
- Cancelled bookings do not affect room availability

### Booking Rules
- Check-in date cannot be in the past
- Check-out date must be after check-in date
- Number of guests cannot exceed room capacity
- Room must be active to be booked
- Users can only view and cancel their own bookings

### Price Calculation
- Total price = Price per night × Number of nights
- Number of nights = Check-out date - Check-in date

## H2 Database Console

Access the H2 console at: `http://localhost:8080/h2-console`

**Connection Details:**
- JDBC URL: `jdbc:h2:mem:hoteldb`
- Username: `sa`
- Password: (leave empty)

## Error Handling

The API returns standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "data": null
}
```

## Success Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

## Project Structure

```
src/main/java/com/hotel/
├── config/
│   ├── SecurityConfig.java        # Spring Security configuration
│   └── DataInitializer.java       # Initialize sample data
├── controller/
│   ├── AdminController.java       # Admin endpoints
│   └── UserController.java        # User endpoints
├── dto/
│   ├── RoomRequest.java
│   ├── RoomResponse.java
│   ├── BookingRequest.java
│   ├── BookingResponse.java
│   ├── RoomSearchRequest.java
│   └── ApiResponse.java
├── entity/
│   ├── User.java
│   ├── Room.java
│   └── Booking.java
├── repository/
│   ├── UserRepository.java
│   ├── RoomRepository.java
│   └── BookingRepository.java
├── service/
│   ├── RoomService.java
│   ├── BookingService.java
│   └── UserDetailsServiceImpl.java
└── HotelManagementApplication.java # Main application class
```

## Testing the Application

### Using Postman
1. Import the API endpoints listed above
2. Set Authorization type to "Basic Auth"
3. Enter username and password
4. Test the endpoints

### Using cURL
All cURL examples are provided in the "Example API Usage with cURL" section above.

## Troubleshooting

### Port Already in Use
If port 8080 is already in use, change it in `application.properties`:
```properties
server.port=8081
```

### Database Issues
The application uses an in-memory H2 database. All data is reset when the application restarts.

## Future Enhancements

- JWT-based authentication
- Payment integration
- Email notifications
- Room images upload
- Advanced search filters
- Booking history reports
- Multiple hotel support
- User registration endpoint
- Password reset functionality

## License

This project is for educational purposes.

## Contact

For questions or issues, please create an issue in the repository.

