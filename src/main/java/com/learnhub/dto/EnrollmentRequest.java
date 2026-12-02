package com.learnhub.dto;

import jakarta.validation.constraints.*;

public record EnrollmentRequest(
    @NotNull Long courseId,
    @NotNull Long learnerId
) {}