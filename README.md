# LearnHub

Plateforme de gestion de cours en ligne - Projet DevOps de groupe.

Équipe : Ouahiba Aknan, Malak Khatib, Salma Bouazza, Moncef Laamari

## Stack

Java 21, Spring Boot 4.1.2, Spring Data JPA, PostgreSQL, JUnit 5, React + Vite, Docker / Docker Compose, Kubernetes (Minikube), 【entity-GitHub Actions¦canonical_name=GitHub】, 【entity-GitHub¦canonical_name=GitHub】, Jira.

## Ce qui marche

- **Category** - CRUD complet, DTO, validation
- **Course** - CRUD complet, DTO, validation
- **Learner** - CRUD complet, DTO, validation @Email
- **Enrollment** - CRUD complet, progress 0 -> 50 -> 100, doublon = 409
- **Auth** - Login / Register, rôles ADMIN / STUDENT, BCrypt
    - ADMIN voit tout
    - STUDENT voit seulement Dashboard + Mes Cours + Mes Inscriptions
- **Frontend** - Login, Dashboard, Cours avec images livres, Catégories, Apprenants, Inscriptions, Mode clair / sombre, Calendrier
- **DataSeeder** - 8 cours, 4 catégories, 6 apprenants, 8 inscriptions, au démarrage
- DTO partout, jamais d'entité exposée
- Gestion des erreurs : 400, 404, 409, sans stack trace
- Documentation Swagger : http://localhost:8080/swagger-ui.html
- **Total : 43 tests, BUILD SUCCESS, CI verte**

## Comptes pour tester

Admin :
- Email : admin@learnhub.com
- Mot de passe : admin123

Étudiant :
- Email : sara@test.com
- Mot de passe : sara123

## Lancer le projet en local

1. Créer un fichier `.env` à partir de `.env.example` :
```bash
cp .env.example .env
