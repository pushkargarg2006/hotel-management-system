package com.hotel.service;

import com.hotel.dto.RoomRequest;
import com.hotel.dto.RoomResponse;
import com.hotel.dto.RoomSearchRequest;
import com.hotel.entity.Room;
import com.hotel.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RoomService {
    
    private final RoomRepository roomRepository;
    
    @Transactional
    public RoomResponse createRoom(RoomRequest request) {
        if (roomRepository.findByRoomNumber(request.getRoomNumber()).isPresent()) {
            throw new RuntimeException("Room with number " + request.getRoomNumber() + " already exists");
        }
        
        Room room = new Room();
        room.setRoomNumber(request.getRoomNumber());
        room.setRoomType(request.getRoomType());
        room.setPricePerNight(request.getPricePerNight());
        room.setCapacity(request.getCapacity());
        room.setDescription(request.getDescription());
        room.setIsActive(request.getIsActive());
        
        Room savedRoom = roomRepository.save(room);
        return mapToResponse(savedRoom);
    }
    
    @Transactional
    public RoomResponse updateRoom(Long roomId, RoomRequest request) {
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + roomId));
        
        // Check if room number is being changed and if it's already taken
        if (!room.getRoomNumber().equals(request.getRoomNumber())) {
            if (roomRepository.findByRoomNumber(request.getRoomNumber()).isPresent()) {
                throw new RuntimeException("Room with number " + request.getRoomNumber() + " already exists");
            }
        }
        
        room.setRoomNumber(request.getRoomNumber());
        room.setRoomType(request.getRoomType());
        room.setPricePerNight(request.getPricePerNight());
        room.setCapacity(request.getCapacity());
        room.setDescription(request.getDescription());
        room.setIsActive(request.getIsActive());
        
        Room updatedRoom = roomRepository.save(room);
        return mapToResponse(updatedRoom);
    }
    
    public RoomResponse getRoomById(Long roomId) {
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + roomId));
        return mapToResponse(room);
    }
    
    public List<RoomResponse> getAllRooms() {
        return roomRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<RoomResponse> getAllActiveRooms() {
        return roomRepository.findByIsActiveTrue().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<RoomResponse> searchAvailableRooms(RoomSearchRequest request) {
        if (request.getCheckInDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Check-in date cannot be in the past");
        }
        if (request.getCheckOutDate().isBefore(request.getCheckInDate())) {
            throw new RuntimeException("Check-out date must be after check-in date");
        }
        
        List<Room> availableRooms = roomRepository.findAvailableRooms(
                request.getCheckInDate(), 
                request.getCheckOutDate()
        );
        
        if (request.getRoomType() != null && !request.getRoomType().isEmpty()) {
            availableRooms = availableRooms.stream()
                    .filter(room -> room.getRoomType().equalsIgnoreCase(request.getRoomType()))
                    .collect(Collectors.toList());
        }
        
        return availableRooms.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public boolean checkRoomAvailability(Long roomId, LocalDate checkInDate, LocalDate checkOutDate) {
        roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + roomId));
        return roomRepository.isRoomAvailable(roomId, checkInDate, checkOutDate);
    }
    
    private RoomResponse mapToResponse(Room room) {
        RoomResponse response = new RoomResponse();
        response.setId(room.getId());
        response.setRoomNumber(room.getRoomNumber());
        response.setRoomType(room.getRoomType());
        response.setPricePerNight(room.getPricePerNight());
        response.setCapacity(room.getCapacity());
        response.setDescription(room.getDescription());
        response.setIsActive(room.getIsActive());
        return response;
    }
}

