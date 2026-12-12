package com.eventbooking.dto.response;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class BookingResponse {
    private Long id;
    private String eventName;
    private Integer tickets;
    private BigDecimal totalPrice;
    private LocalDateTime bookingTime;
    private String status;
}