package app.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * The body of POST /auth/signup.
 *
 * @param email the organiser's email address; must be a valid, non-blank email
 * @param password the organiser's chosen password, in plain text over HTTPS only; stored as a
 *     BCrypt hash, never as submitted
 */
public record SignupRequest(
    @NotBlank(message = "Email is required") @Email(message = "Email must be a valid address")
        String email,
    @NotBlank(message = "Password is required")
        @Size(min = 8, max = 100, message = "Password must be at least 8 characters")
        String password) {}
