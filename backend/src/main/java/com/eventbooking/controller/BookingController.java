package com.eventbooking.controller;

import com.eventbooking.dto.request.BookTicketRequest;
import com.eventbooking.dto.response.ApiResponse;
import com.eventbooking.dto.response.BookingResponse;
import com.eventbooking.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;




    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getMyBookings() {
        List<BookingResponse> response = bookingService.getMyBookings();
        return ResponseEntity.ok(ApiResponse.<List<BookingResponse>>builder()
                .success(true).message("Bookings fetched successfully").data(response).build());
    }


    @PostMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<BookingResponse>> cancelBooking(@PathVariable Long id) {
        BookingResponse response = bookingService.cancelBooking(id);
        return ResponseEntity.ok(ApiResponse.<BookingResponse>builder()
                .success(true).message("Booking cancelled successfully").data(response).build());
    }
}