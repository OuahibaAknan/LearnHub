package com.learnhub.dto;

import com.learnhub.entity.Role;
import com.learnhub.entity.User;

public record LoginResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        Role role
) {
    public static LoginResponse from(User user) {
        return new LoginResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRole()
        );
    }
}
