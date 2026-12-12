package com.eventbooking.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AddSeatsRequest {
    @NotNull(message = "Seats to add is required")
    @Min(value = 1, message = "Must add at least 1 seat")
    private Integer seatsToAdd;
}