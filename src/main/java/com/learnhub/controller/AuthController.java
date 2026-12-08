package com.learnhub.controller;

import com.learnhub.dto.LoginRequest;
import com.learnhub.dto.LoginResponse;
import com.learnhub.dto.RegisterRequest;
import com.learnhub.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /**
     * V1 simple (demo) :
     * - POST /api/auth/login    -> verifie email + mot de passe, renvoie les infos user (sans le mot de passe)
     * - POST /api/auth/register -> cree un compte STUDENT
     *
     * Pas de Spring Security web / pas de JWT pour l'instant : les autres endpoints restent ouverts.
     * Le frontend garde l'utilisateur connecte dans localStorage.
     */
    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public LoginResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }
}
