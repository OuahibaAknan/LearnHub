package com.learnhub.service;

import com.learnhub.dto.LoginRequest;
import com.learnhub.dto.LoginResponse;
import com.learnhub.dto.RegisterRequest;
import com.learnhub.entity.Role;
import com.learnhub.entity.User;
import com.learnhub.exception.DuplicateResourceException;
import com.learnhub.exception.UnauthorizedException;
import com.learnhub.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    private AuthService authService;
    private BCryptPasswordEncoder encoder;

    @BeforeEach
    void setUp() {
        authService = new AuthService(userRepository);
        encoder = new BCryptPasswordEncoder();
    }

    private User buildUser(String email, String rawPassword, Role role) {
        User u = new User();
        u.setId(1L);
        u.setFirstName("Sara");
        u.setLastName("Alami");
        u.setEmail(email);
        u.setPassword(encoder.encode(rawPassword)); // mot de passe stocke hashe
        u.setRole(role);
        return u;
    }

    @Test
    void login_bonMotDePasse_retourneUser() {
        User user = buildUser("sara@test.com", "sara123", Role.STUDENT);
        when(userRepository.findByEmail("sara@test.com")).thenReturn(Optional.of(user));

        LoginResponse res = authService.login(new LoginRequest("sara@test.com", "sara123"));

        assertEquals("sara@test.com", res.email());
        assertEquals(Role.STUDENT, res.role());
        assertEquals("Sara", res.firstName());
    }

    @Test
    void login_mauvaisPassword_lance401() {
        User user = buildUser("sara@test.com", "sara123", Role.STUDENT);
        when(userRepository.findByEmail("sara@test.com")).thenReturn(Optional.of(user));

        assertThrows(UnauthorizedException.class,
                () -> authService.login(new LoginRequest("sara@test.com", "mauvais")));
    }

    @Test
    void register_doublon_lance409() {
        when(userRepository.existsByEmail("sara@test.com")).thenReturn(true);

        assertThrows(DuplicateResourceException.class,
                () -> authService.register(new RegisterRequest("Sara", "Alami", "sara@test.com", "sara123")));
        verify(userRepository, never()).save(any(User.class));
    }
}
