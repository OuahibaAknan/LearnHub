# LearnHub

Plateforme de gestion de cours en ligne - Projet DevOps de groupe.

Équipe : Ouahiba Aknan, Malak Khatib, Salma Bouazza, Moncef Laamari

## Stack

Java 21, Spring Boot 4.1.2, Spring Data JPA, PostgreSQL, JUnit 5, Docker / Docker Compose, Kubernetes (Minikube), 【entity-GitHub¦canonical_name=GitHub】 Actions, 【entity-GitHub¦canonical_name=GitHub】, Jira.

## Ce qui marche

- **Category** - Ouahiba : CRUD complet, DTO, 10 tests
- **Course** - Malak : CRUD complet, DTO, 14 tests
- **Learner** - Salma : CRUD complet, DTO, validation @Email, 11 tests
- **Enrollment** - Moncef : CRUD complet, progress 0 -> 50, 4 tests
- **Total : 40 tests, BUILD SUCCESS**
- DTO partout, jamais d'entité exposée
- Gestion des erreurs : 400, 404, 409, sans stack trace
- Documentation Swagger : http://localhost:8080/swagger-ui.html

## Lancer le projet en local

1. Créer un fichier `.env` à partir de `.env.example` :
```bash
cp .env.example .env