package com.eventbooking.service;

import com.eventbooking.dto.request.EventRequest;
import com.eventbooking.dto.response.EventResponse;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public interface EventService {
    EventResponse createEvent(EventRequest request);
    List<EventResponse> getAllEvents();
    EventResponse updateEvent(Long id, EventRequest request);
    void deleteEvent(Long id);
    EventResponse addSeats(Long id, Integer seatsToAdd);


    List<EventResponse> searchEvents(String name, String venue, String category,
                                     LocalDateTime startDate, LocalDateTime endDate,
                                     BigDecimal minPrice, BigDecimal maxPrice);
}