package com.eventbooking.service.impl;

import com.eventbooking.dto.request.BookTicketRequest;
import com.eventbooking.dto.response.BookingResponse;
import com.eventbooking.entity.*;
import com.eventbooking.exception.InsufficientSeatsException;
import com.eventbooking.exception.InvalidBookingException;
import com.eventbooking.exception.ResourceNotFoundException;
import com.eventbooking.exception.UnauthorizedBookingAccessException;
import com.eventbooking.repository.BookingRepository;
import com.eventbooking.repository.EventRepository;
import com.eventbooking.repository.UserRepository;
import com.eventbooking.security.SecurityUtil;
import com.eventbooking.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public BookingResponse bookTicket(Long eventId, BookTicketRequest request) {
        String userEmail = SecurityUtil.getCurrentUserEmail();
        if (userEmail == null) {
            throw new InvalidBookingException("User not authenticated");
        }

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));


        Event event = eventRepository.findByIdWithLock(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found"));


        if (event.getDateTime().isBefore(LocalDateTime.now())) {
            throw new InvalidBookingException("Cannot book tickets for a past event");
        }


        if (request.getTickets() > event.getAvailableSeats()) {
            throw new InsufficientSeatsException("Only " + event.getAvailableSeats() + " seats are available");
        }


        event.setAvailableSeats(event.getAvailableSeats() - request.getTickets());
        eventRepository.save(event);


        BigDecimal totalPrice = event.getTicketPrice().multiply(BigDecimal.valueOf(request.getTickets()));


        Booking booking = Booking.builder()
                .user(user)
                .event(event)
                .tickets(request.getTickets())
                .totalPrice(totalPrice)
                .status(BookingStatus.CONFIRMED)
                .build();

        Booking savedBooking = bookingRepository.save(booking);
        return mapToResponse(savedBooking);
    }

    @Override
    public List<BookingResponse> getMyBookings() {
        String userEmail = SecurityUtil.getCurrentUserEmail();
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return bookingRepository.findByUser(user).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public BookingResponse cancelBooking(Long bookingId) {
        String userEmail = SecurityUtil.getCurrentUserEmail();
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));


        if (!booking.getUser().getId().equals(user.getId())) {
            throw new UnauthorizedBookingAccessException("You can only cancel your own bookings");
        }


        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new InvalidBookingException("Booking is already cancelled");
        }


        if (booking.getEvent().getDateTime().isBefore(LocalDateTime.now())) {
            throw new InvalidBookingException("Cannot cancel booking after event has started");
        }


        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);

        Event event = booking.getEvent();
        event.setAvailableSeats(event.getAvailableSeats() + booking.getTickets());
        eventRepository.save(event);

        return mapToResponse(booking);
    }


    private BookingResponse mapToResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setId(booking.getId());
        response.setEventName(booking.getEvent().getName());
        response.setTickets(booking.getTickets());
        response.setTotalPrice(booking.getTotalPrice());
        response.setBookingTime(booking.getBookingTime());
        response.setStatus(booking.getStatus().name());
        return response;
    }
}
