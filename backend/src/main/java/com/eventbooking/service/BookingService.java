package com.eventbooking.service;

import com.eventbooking.dto.request.BookTicketRequest;
import com.eventbooking.dto.response.BookingResponse;

import java.util.List;

public interface BookingService {
    BookingResponse bookTicket(Long eventId, BookTicketRequest request);
    List<BookingResponse> getMyBookings();
    BookingResponse cancelBooking(Long bookingId);
}