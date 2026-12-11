package app.auth;

import jakarta.validation.constraints.NotBlank;

/**
 * The body of POST /auth/login.
 *
 * @param email the organiser's email address
 * @param password the organiser's password, in plain text over HTTPS only
 */
public record LoginRequest(
    @NotBlank(message = "Email is required") String email,
    @NotBlank(message = "Password is required") String password) {}
