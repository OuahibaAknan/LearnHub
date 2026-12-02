package com.learnhub.controller;

import com.learnhub.dto.EnrollmentResponse;
import com.learnhub.service.EnrollmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/learners")
public class LearnerProgressController {

    private final EnrollmentService enrollmentService;

    public LearnerProgressController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @GetMapping("/{id}/progress")
    public List<EnrollmentResponse> getLearnerProgress(@PathVariable Long id) {
        return enrollmentService.findByLearnerId(id);
    }
}