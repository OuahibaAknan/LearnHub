package com.learnhub.dto;

import com.learnhub.entity.Status;
import jakarta.validation.constraints.*;

public record EnrollmentProgressRequest(
    @NotNull @Min(0) @Max(100) Integer progress,
    Status status
) {}