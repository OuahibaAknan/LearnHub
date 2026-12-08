package com.learnhub.service;

import com.learnhub.dto.LoginRequest;
import com.learnhub.dto.LoginResponse;
import com.learnhub.dto.RegisterRequest;
import com.learnhub.entity.Role;
import com.learnhub.entity.User;
import com.learnhub.exception.DuplicateResourceException;
import com.learnhub.exception.UnauthorizedException;
import com.learnhub.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
        // V1 simple : on instancie BCrypt directement (pas de Spring Security web configure).
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // Connexion : on cherche l'utilisateur par email, puis on verifie le mot de passe.
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new UnauthorizedException("Email ou mot de passe incorrect"));

        // matches() compare le mot de passe en clair avec le hash stocke en BDD
        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new UnauthorizedException("Email ou mot de passe incorrect");
        }

        return LoginResponse.from(user);
    }

    // Inscription : cree un compte STUDENT par defaut.
    public LoginResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Cet email est deja utilise");
        }

        User user = new User();
        user.setFirstName(request.firstName());
        user.setLastName(request.lastName());
        user.setEmail(request.email());
        // On ne stocke JAMAIS le mot de passe en clair : on le crypte avec BCrypt
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(Role.STUDENT); // role par defaut

        userRepository.save(user);
        return LoginResponse.from(user);
    }

    // Utilise par le DataSeeder pour creer des users avec un role choisi
    public User createUser(String firstName, String lastName, String email, String rawPassword, Role role) {
        User user = new User();
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setRole(role);
        return userRepository.save(user);
    }

    public boolean hasAnyUser() {
        return userRepository.count() > 0;
    }
}
