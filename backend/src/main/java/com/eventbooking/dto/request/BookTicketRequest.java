package com.eventbooking.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class BookTicketRequest {
    @NotNull(message = "Ticket quantity is required")
    @Min(value = 1, message = "Must book at least 1 ticket")
    private Integer tickets;
}