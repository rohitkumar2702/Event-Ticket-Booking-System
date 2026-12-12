package com.eventbooking.service.impl;

import com.eventbooking.dto.request.EventRequest;
import com.eventbooking.dto.response.EventResponse;
import com.eventbooking.entity.BookingStatus;
import com.eventbooking.entity.Event;
import com.eventbooking.exception.InvalidBookingException;
import com.eventbooking.exception.ResourceNotFoundException;
import com.eventbooking.repository.EventRepository;
import com.eventbooking.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;

    @Override
    @Transactional
    public EventResponse createEvent(EventRequest request) {
        if (eventRepository.existsByEventCode(request.getEventCode())) {
            throw new InvalidBookingException("Event code already exists: " + request.getEventCode());
        }

        Event event = Event.builder()
                .eventCode(request.getEventCode())
                .name(request.getName())
                .venue(request.getVenue())
                .category(request.getCategory())
                .dateTime(request.getDateTime())
                .ticketPrice(request.getTicketPrice())
                .totalSeats(request.getTotalSeats())
                .availableSeats(request.getTotalSeats())
                .build();

        Event savedEvent = eventRepository.save(event);
        return mapToResponse(savedEvent);
    }

    @Override
    public List<EventResponse> getAllEvents() {
        return eventRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public EventResponse updateEvent(Long id, EventRequest request) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with ID: " + id));

        if (!event.getEventCode().equals(request.getEventCode()) &&
                eventRepository.existsByEventCode(request.getEventCode())) {
            throw new InvalidBookingException("Event code already exists: " + request.getEventCode());
        }

        int seatDifference = request.getTotalSeats() - event.getTotalSeats();
        int newAvailableSeats = event.getAvailableSeats() + seatDifference;

        if (newAvailableSeats < 0) {
            throw new InvalidBookingException("Cannot reduce total seats below already booked seats.");
        }

        event.setEventCode(request.getEventCode());
        event.setName(request.getName());
        event.setVenue(request.getVenue());
        event.setCategory(request.getCategory());
        event.setDateTime(request.getDateTime());
        event.setTicketPrice(request.getTicketPrice());
        event.setTotalSeats(request.getTotalSeats());
        event.setAvailableSeats(newAvailableSeats);

        Event updatedEvent = eventRepository.save(event);
        return mapToResponse(updatedEvent);
    }

    @Override
    @Transactional
    public void deleteEvent(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with ID: " + id));


        boolean hasActiveBookings = event.getBookings() != null && event.getBookings().stream()
                .anyMatch(booking -> booking.getStatus() == BookingStatus.CONFIRMED);

        if (hasActiveBookings) {
            throw new InvalidBookingException("Cannot delete event. There are active bookings. Cancel them first.");
        }

        eventRepository.delete(event);
    }

    @Override
    @Transactional
    public EventResponse addSeats(Long id, Integer seatsToAdd) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with ID: " + id));

        event.setTotalSeats(event.getTotalSeats() + seatsToAdd);
        event.setAvailableSeats(event.getAvailableSeats() + seatsToAdd);

        Event updatedEvent = eventRepository.save(event);
        return mapToResponse(updatedEvent);
    }

    @Override
    public List<EventResponse> searchEvents(String name, String venue, String category,
                                            LocalDateTime startDate, LocalDateTime endDate,
                                            BigDecimal minPrice, BigDecimal maxPrice) {
        return eventRepository.findAll().stream()
                .filter(e -> name == null || e.getName().toLowerCase().contains(name.toLowerCase()))
                .filter(e -> venue == null || e.getVenue().toLowerCase().contains(venue.toLowerCase()))
                .filter(e -> category == null || e.getCategory().equalsIgnoreCase(category))
                .filter(e -> startDate == null || !e.getDateTime().isBefore(startDate))
                .filter(e -> endDate == null || !e.getDateTime().isAfter(endDate))
                .filter(e -> minPrice == null || e.getTicketPrice().compareTo(minPrice) >= 0)
                .filter(e -> maxPrice == null || e.getTicketPrice().compareTo(maxPrice) <= 0)
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private EventResponse mapToResponse(Event event) {
        EventResponse response = new EventResponse();
        response.setId(event.getId());
        response.setEventCode(event.getEventCode());
        response.setName(event.getName());
        response.setVenue(event.getVenue());
        response.setCategory(event.getCategory());
        response.setDateTime(event.getDateTime());
        response.setTicketPrice(event.getTicketPrice());
        response.setTotalSeats(event.getTotalSeats());
        response.setAvailableSeats(event.getAvailableSeats());
        return response;
    }
}