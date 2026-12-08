package com.learnhub.config;

import com.learnhub.entity.*;
import com.learnhub.repository.*;
import com.learnhub.service.AuthService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepo;
    private final CourseRepository courseRepo;
    private final LearnerRepository learnerRepo;
    private final EnrollmentRepository enrollmentRepo;
    private final AuthService authService;

    public DataSeeder(CategoryRepository categoryRepo,
                      CourseRepository courseRepo,
                      LearnerRepository learnerRepo,
                      EnrollmentRepository enrollmentRepo,
                      AuthService authService) {
        this.categoryRepo = categoryRepo;
        this.courseRepo = courseRepo;
        this.learnerRepo = learnerRepo;
        this.enrollmentRepo = enrollmentRepo;
        this.authService = authService;
    }

    @Override
    public void run(String... args) {
        // --- USERS (auth) : on les cree si aucun user n'existe (independant du seed cours) ---
        seedUsers();

        // Si la BDD a deja des donnees, on ne fait rien (pas de doublons au redemarrage)
        if (categoryRepo.count() > 0) {
            return;
        }

        // ==================== A. CATEGORIES (4) ====================
        Category info = new Category("Informatique", "Cours de programmation et developpement");
        categoryRepo.save(info);

        Category langues = new Category("Langues", "Apprendre les langues etrangeres");
        categoryRepo.save(langues);

        Category design = new Category("Design", "UI/UX, Graphisme, Figma");
        categoryRepo.save(design);

        Category business = new Category("Business", "Gestion, Marketing, Entrepreneuriat");
        categoryRepo.save(business);

        // ==================== B. COURS (8) ====================
        // Informatique
        Course java = createCourse("Java pour debutants", "Les bases de Java pas a pas", 10, Level.DEBUTANT, info);
        Course python = createCourse("Python pour debutants", "Decouvrir Python depuis zero", 12, Level.DEBUTANT, info);
        Course spring = createCourse("Spring Boot Avance", "Creer des API robustes avec Spring Boot", 18, Level.AVANCE, info);
        Course react = createCourse("React Moderne", "Construire des interfaces modernes avec React", 14, Level.INTERMEDIAIRE, info);

        // Langues
        Course anglais = createCourse("Anglais Debutant", "Les bases de l'anglais", 15, Level.DEBUTANT, langues);
        Course francais = createCourse("Francais B1", "Ameliorer son francais niveau B1", 20, Level.INTERMEDIAIRE, langues);

        // Design
        Course figma = createCourse("UI/UX avec Figma", "Concevoir des maquettes avec Figma", 12, Level.INTERMEDIAIRE, design);

        // Business
        Course marketing = createCourse("Marketing Digital", "Les fondamentaux du marketing en ligne", 8, Level.DEBUTANT, business);

        // ==================== C. APPRENANTS (6) ====================
        Learner sara = createLearner("Sara", "Alami", "sara@test.com");
        Learner ali = createLearner("Ali", "Ben", "ali@test.com");
        Learner salma = createLearner("Salma", "Bouazza", "salma@test.com");
        Learner moncef = createLearner("Moncef", "Laamari", "moncef@test.com");
        Learner yasmine = createLearner("Yasmine", "El Fassi", "yasmine@test.com");
        Learner omar = createLearner("Omar", "Berrada", "omar@test.com");

        // ==================== D. INSCRIPTIONS (8) ====================
        createEnrollment(sara, java, 50);
        createEnrollment(sara, anglais, 20);
        createEnrollment(ali, python, 0);
        createEnrollment(ali, react, 100);      // TERMINE car progress == 100
        createEnrollment(salma, figma, 75);
        createEnrollment(yasmine, marketing, 30);
        createEnrollment(omar, spring, 10);
        createEnrollment(moncef, francais, 60);

        System.out.println(">>> SEED OK : 4 categories, 8 cours, 6 apprenants, 8 inscriptions");
    }

    // Cree les comptes de demo (admin + etudiant) si la table users est vide.
    // Le mot de passe est crypte avec BCrypt (jamais stocke en clair).
    private void seedUsers() {
        if (authService.hasAnyUser()) {
            return; // deja des users, on ne touche pas
        }
        authService.createUser("Admin", "LearnHub", "admin@learnhub.com", "admin123", Role.ADMIN);
        // Meme email que l'apprenant Sara : c'est un User separe (table users) pour la connexion.
        authService.createUser("Sara", "Alami", "sara@test.com", "sara123", Role.STUDENT);
        System.out.println(">>> SEED USERS OK : admin@learnhub.com/admin123, sara@test.com/sara123");
    }

    // Petite methode utilitaire pour creer un cours (code plus lisible)
    private Course createCourse(String title, String description, int hours, Level level, Category category) {
        Course c = new Course();
        c.setTitle(title);
        c.setDescription(description);
        c.setDurationHours(hours);
        c.setLevel(level);
        c.setCategory(category);
        return courseRepo.save(c);
    }

    // Petite methode utilitaire pour creer un apprenant
    private Learner createLearner(String firstName, String lastName, String email) {
        Learner l = new Learner();
        l.setFirstName(firstName);
        l.setLastName(lastName);
        l.setEmail(email);
        return learnerRepo.save(l);
    }

    // Petite methode utilitaire pour creer une inscription
    // Regle : si progress == 100, le statut est TERMINE, sinon EN_COURS
    private Enrollment createEnrollment(Learner learner, Course course, int progress) {
        Enrollment e = new Enrollment();
        e.setLearner(learner);
        e.setCourse(course);
        e.setProgress(progress);
        e.setStatus(progress == 100 ? Status.TERMINE : Status.EN_COURS);
        return enrollmentRepo.save(e);
    }
}
