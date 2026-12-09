package com.learnhub.service;

import com.learnhub.dto.EnrollmentProgressRequest;
import com.learnhub.dto.EnrollmentRequest;
import com.learnhub.dto.EnrollmentResponse;
import com.learnhub.entity.Course;
import com.learnhub.entity.Enrollment;
import com.learnhub.entity.Learner;
import com.learnhub.entity.Status;
import com.learnhub.exception.ResourceNotFoundException;
import com.learnhub.repository.CourseRepository;
import com.learnhub.repository.EnrollmentRepository;
import com.learnhub.repository.LearnerRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import com.learnhub.exception.DuplicateResourceException;

@Service
@Transactional(readOnly = true)
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;
    private final LearnerRepository learnerRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository, CourseRepository courseRepository, LearnerRepository learnerRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.courseRepository = courseRepository;
        this.learnerRepository = learnerRepository;
    }

    public List<EnrollmentResponse> findAll() {
        return enrollmentRepository.findAll().stream().map(EnrollmentResponse::from).toList();
    }

    public EnrollmentResponse findById(Long id) {
        return EnrollmentResponse.from(getEnrollment(id));
    }

    public List<EnrollmentResponse> findByLearnerId(Long learnerId) {
        return enrollmentRepository.findByLearnerId(learnerId)
            .stream().map(EnrollmentResponse::from).toList();
    }

    @Transactional
    public EnrollmentResponse create(EnrollmentRequest request) {
        if (enrollmentRepository.existsByLearnerIdAndCourseId(request.learnerId(), request.courseId())) {
            throw new DuplicateResourceException("Apprenant déjà inscrit à ce cours");
        }
        Course course = courseRepository.findById(request.courseId())
            .orElseThrow(() -> new ResourceNotFoundException("Cours introuvable avec id : " + request.courseId()));
        Learner learner = learnerRepository.findById(request.learnerId())
            .orElseThrow(() -> new ResourceNotFoundException("Apprenant introuvable avec id : " + request.learnerId()));
        Enrollment e = new Enrollment();
        e.setCourse(course);
        e.setLearner(learner);
        e.setEnrollmentDate(LocalDate.now());
        e.setProgress(0);
        e.setStatus(Status.EN_COURS);
        return EnrollmentResponse.from(enrollmentRepository.save(e));
    }

    @Transactional
    public EnrollmentResponse update(Long id, EnrollmentRequest request) {
        Enrollment e = getEnrollment(id);
        if (request.courseId() != null) {
            Course course = courseRepository.findById(request.courseId())
                .orElseThrow(() -> new ResourceNotFoundException("Cours introuvable avec id : " + request.courseId()));
            e.setCourse(course);
        }
        if (request.learnerId() != null) {
            Learner learner = learnerRepository.findById(request.learnerId())
                .orElseThrow(() -> new ResourceNotFoundException("Apprenant introuvable avec id : " + request.learnerId()));
            e.setLearner(learner);
        }
        return EnrollmentResponse.from(enrollmentRepository.save(e));
    }

    @Transactional
    public EnrollmentResponse updateProgress(Long id, EnrollmentProgressRequest request) {
        Enrollment e = getEnrollment(id);
        e.setProgress(request.progress());
        if (request.status() != null) {
            e.setStatus(request.status());
        } else if (request.progress() == 100) {
            e.setStatus(Status.TERMINE);
        } else {
            e.setStatus(Status.EN_COURS);
        }
        return EnrollmentResponse.from(enrollmentRepository.save(e));
    }

    @Transactional
    public void delete(Long id) {
        getEnrollment(id);
        enrollmentRepository.deleteById(id);
    }

    private Enrollment getEnrollment(Long id) {
        return enrollmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Inscription introuvable avec id : " + id));
    }
}