package com.eventbooking.dto.response;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class EventResponse {
    private Long id;
    private String eventCode;
    private String name;
    private String venue;
    private String category;
    private LocalDateTime dateTime;
    private BigDecimal ticketPrice;
    private Integer totalSeats;
    private Integer availableSeats;
}