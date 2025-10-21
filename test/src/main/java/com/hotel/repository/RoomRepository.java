package com.hotel.repository;

import com.hotel.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    Optional<Room> findByRoomNumber(String roomNumber);
    List<Room> findByIsActiveTrue();
    List<Room> findByRoomTypeAndIsActiveTrue(String roomType);
    
    @Query("SELECT r FROM Room r WHERE r.isActive = true AND r.id NOT IN " +
           "(SELECT b.room.id FROM Booking b WHERE b.status = 'CONFIRMED' AND " +
           "((b.checkInDate <= :checkOutDate AND b.checkOutDate >= :checkInDate)))")
    List<Room> findAvailableRooms(@Param("checkInDate") LocalDate checkInDate, 
                                   @Param("checkOutDate") LocalDate checkOutDate);
    
    @Query("SELECT CASE WHEN COUNT(b) = 0 THEN true ELSE false END FROM Booking b " +
           "WHERE b.room.id = :roomId AND b.status = 'CONFIRMED' AND " +
           "((b.checkInDate <= :checkOutDate AND b.checkOutDate >= :checkInDate))")
    boolean isRoomAvailable(@Param("roomId") Long roomId, 
                           @Param("checkInDate") LocalDate checkInDate, 
                           @Param("checkOutDate") LocalDate checkOutDate);
}

