package com.kirana.store.security;

import com.kirana.store.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component("userSecurity")
@RequiredArgsConstructor
public class UserSecurity {

    private final UserRepository userRepository;

    public boolean isCurrentUserOrAdmin(String id, Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {
            return false;
        }

        // Admin can access any user's profile
        boolean isAdmin = authentication.getAuthorities()
                .stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN")
                );

        if (isAdmin) {
            return true;
        }

        // Get current authenticated user's mobile
        String mobile = authentication.getName();

        // Check whether requested ID belongs to current user
        return userRepository.findByMobile(mobile)
                .map(user -> user.getId().equals(id))
                .orElse(false);
    }
}