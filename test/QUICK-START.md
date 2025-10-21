# Quick Start Guide

This guide will help you get the Hotel Management System up and running quickly.

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

## Running the Application

### Option 1: Using the start script (Recommended)

```bash
./start.sh
```

This script will:
1. Check if Java and Maven are installed
2. Build the project
3. Start the application

### Option 2: Manual build and run

```bash
# Build the project
mvn clean install -DskipTests -s settings.xml

# Run the application
mvn spring-boot:run -s settings.xml
```

### Option 3: Run the JAR file

```bash
# Build the project
mvn clean package -DskipTests -s settings.xml

# Run the JAR
java -jar target/hotel-management-1.0.0.jar
```

## Verify the Application is Running

Once the application starts, you should see:
```
Started HotelManagementApplication in X.XXX seconds
```

The application will be available at: `http://localhost:8080`

## Quick Test

### Test 1: Admin creates a room

```bash
curl -X POST http://localhost:8080/api/admin/rooms \
  -u admin:admin123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomNumber": "999",
    "roomType": "Test Room",
    "pricePerNight": 150.00,
    "capacity": 2,
    "description": "Test room",
    "isActive": true
  }'
```

Expected Response:
```json
{
  "success": true,
  "message": "Room created successfully",
  "data": {
    "id": 9,
    "roomNumber": "999",
    "roomType": "Test Room",
    "pricePerNight": 150.00,
    "capacity": 2,
    "description": "Test room",
    "isActive": true
  }
}
```

### Test 2: User searches for available rooms

```bash
curl -X POST http://localhost:8080/api/user/rooms/search \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "checkInDate": "2025-12-01",
    "checkOutDate": "2025-12-05"
  }'
```

Expected Response: List of available rooms

### Test 3: User creates a booking

```bash
curl -X POST http://localhost:8080/api/user/bookings \
  -u user1:user123 \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": 1,
    "checkInDate": "2025-12-01",
    "checkOutDate": "2025-12-05",
    "numberOfGuests": 1
  }'
```

Expected Response:
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "id": 1,
    "roomId": 1,
    "roomNumber": "101",
    "username": "user1",
    "checkInDate": "2025-12-01",
    "checkOutDate": "2025-12-05",
    "totalPrice": 400.00,
    "numberOfGuests": 1,
    "status": "CONFIRMED",
    "bookingDateTime": "2025-10-21T..."
  }
}
```

### Test 4: User cancels the booking

```bash
curl -X PUT http://localhost:8080/api/user/bookings/1/cancel \
  -u user1:user123
```

Expected Response:
```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": {
    ...
    "status": "CANCELLED"
  }
}
```

## Default Data

The application comes pre-loaded with:

### Users:
- **Admin**: username=`admin`, password=`admin123`
- **User1**: username=`user1`, password=`user123`
- **User2**: username=`user2`, password=`user123`

### Rooms:
- Room 101, 102: Single (1 guest, $100/night)
- Room 201, 202: Double (2 guests, $150/night)
- Room 301, 302: Suite (4 guests, $250/night)
- Room 401, 402: Deluxe (3 guests, $200/night)

## Access H2 Database Console

URL: `http://localhost:8080/h2-console`

Connection details:
- JDBC URL: `jdbc:h2:mem:hoteldb`
- Username: `sa`
- Password: (leave empty)

## Stopping the Application

Press `Ctrl + C` in the terminal where the application is running.

## Troubleshooting

### Port 8080 is already in use

Edit `src/main/resources/application.properties` and change:
```properties
server.port=8081
```

### Build fails

Make sure you're using the settings.xml file:
```bash
mvn clean install -s settings.xml
```

### Authentication fails

Make sure you're using HTTP Basic Auth with the correct credentials:
- Username: admin/user1/user2
- Password: admin123/user123

## Next Steps

- Read [README.md](README.md) for detailed documentation
- See [API-EXAMPLES.md](API-EXAMPLES.md) for more API testing examples
- Review the code structure in `src/main/java/com/hotel/`

## Support

For issues or questions, please refer to the main README.md file.

