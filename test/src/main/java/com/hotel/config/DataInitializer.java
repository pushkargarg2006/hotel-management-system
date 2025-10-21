package com.hotel.config;

import com.hotel.entity.Room;
import com.hotel.entity.User;
import com.hotel.repository.RoomRepository;
import com.hotel.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Set;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final RoomRepository roomRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        initializeUsers();
        initializeRooms();
    }
    
    private void initializeUsers() {
        // Create admin user
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setEmail("admin@hotel.com");
            admin.setRoles(Set.of("ROLE_ADMIN"));
            userRepository.save(admin);
            System.out.println("Admin user created - Username: admin, Password: admin123");
        }
        
        // Create regular users
        if (!userRepository.existsByUsername("user1")) {
            User user1 = new User();
            user1.setUsername("user1");
            user1.setPassword(passwordEncoder.encode("user123"));
            user1.setEmail("user1@email.com");
            user1.setRoles(Set.of("ROLE_USER"));
            userRepository.save(user1);
            System.out.println("User1 created - Username: user1, Password: user123");
        }
        
        if (!userRepository.existsByUsername("user2")) {
            User user2 = new User();
            user2.setUsername("user2");
            user2.setPassword(passwordEncoder.encode("user123"));
            user2.setEmail("user2@email.com");
            user2.setRoles(Set.of("ROLE_USER"));
            userRepository.save(user2);
            System.out.println("User2 created - Username: user2, Password: user123");
        }
    }
    
    private void initializeRooms() {
        // Create sample rooms
        createRoomIfNotExists("101", "Single", new BigDecimal("100.00"), 1, 
                "Cozy single room with city view");
        createRoomIfNotExists("102", "Single", new BigDecimal("100.00"), 1, 
                "Comfortable single room with garden view");
        createRoomIfNotExists("201", "Double", new BigDecimal("150.00"), 2, 
                "Spacious double room with king-size bed");
        createRoomIfNotExists("202", "Double", new BigDecimal("150.00"), 2, 
                "Modern double room with balcony");
        createRoomIfNotExists("301", "Suite", new BigDecimal("250.00"), 4, 
                "Luxury suite with living area and ocean view");
        createRoomIfNotExists("302", "Suite", new BigDecimal("250.00"), 4, 
                "Presidential suite with private terrace");
        createRoomIfNotExists("401", "Deluxe", new BigDecimal("200.00"), 3, 
                "Deluxe room with modern amenities");
        createRoomIfNotExists("402", "Deluxe", new BigDecimal("200.00"), 3, 
                "Deluxe room with panoramic views");
    }
    
    private void createRoomIfNotExists(String roomNumber, String roomType, BigDecimal price, 
                                       Integer capacity, String description) {
        if (roomRepository.findByRoomNumber(roomNumber).isEmpty()) {
            Room room = new Room();
            room.setRoomNumber(roomNumber);
            room.setRoomType(roomType);
            room.setPricePerNight(price);
            room.setCapacity(capacity);
            room.setDescription(description);
            room.setIsActive(true);
            roomRepository.save(room);
            System.out.println("Room created: " + roomNumber + " - " + roomType);
        }
    }
}

