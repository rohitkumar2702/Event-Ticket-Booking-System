package com.eventbooking.controller;

import com.eventbooking.dto.request.AddSeatsRequest;
import com.eventbooking.dto.request.BookTicketRequest;
import com.eventbooking.dto.request.EventRequest;
import com.eventbooking.dto.response.ApiResponse;
import com.eventbooking.dto.response.BookingResponse;
import com.eventbooking.dto.response.EventResponse;
import com.eventbooking.service.BookingService;
import com.eventbooking.service.EventService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;
    private final BookingService bookingService;


    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<EventResponse>> createEvent(@Valid @RequestBody EventRequest request) {
        EventResponse response = eventService.createEvent(request);
        return new ResponseEntity<>(ApiResponse.<EventResponse>builder()
                .success(true).message("Event created successfully").data(response).build(), HttpStatus.CREATED);
    }


    @GetMapping
    public ResponseEntity<ApiResponse<List<EventResponse>>> getAllEvents() {
        List<EventResponse> response = eventService.getAllEvents();
        return ResponseEntity.ok(ApiResponse.<List<EventResponse>>builder()
                .success(true).message("Events fetched successfully").data(response).build());
    }


    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<EventResponse>>> searchEvents(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String venue,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice) {

        List<EventResponse> response = eventService.searchEvents(name, venue, category, startDate, endDate, minPrice, maxPrice);
        return ResponseEntity.ok(ApiResponse.<List<EventResponse>>builder()
                .success(true).message("Search results fetched").data(response).build());
    }


    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<EventResponse>> updateEvent(@PathVariable Long id, @Valid @RequestBody EventRequest request) {
        EventResponse response = eventService.updateEvent(id, request);
        return ResponseEntity.ok(ApiResponse.<EventResponse>builder()
                .success(true).message("Event updated successfully").data(response).build());
    }


    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.ok(ApiResponse.<Void>builder()
                .success(true).message("Event deleted successfully").data(null).build());
    }


    @PostMapping("/{id}/add-seats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<EventResponse>> addSeats(
            @PathVariable Long id,
            @Valid @RequestBody AddSeatsRequest request) {
        EventResponse response = eventService.addSeats(id, request.getSeatsToAdd());
        return ResponseEntity.ok(ApiResponse.<EventResponse>builder()
                .success(true).message("Seats added successfully").data(response).build());
    }


    @PostMapping("/{id}/book")
    public ResponseEntity<ApiResponse<BookingResponse>> bookTicket(
            @PathVariable Long id,
            @Valid @RequestBody BookTicketRequest request) {
        BookingResponse response = bookingService.bookTicket(id, request);
        return new ResponseEntity<>(ApiResponse.<BookingResponse>builder()
                .success(true).message("Tickets booked successfully").data(response).build(), HttpStatus.CREATED);
    }
}