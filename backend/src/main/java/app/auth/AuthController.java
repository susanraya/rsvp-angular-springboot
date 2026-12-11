package app.auth;

import app.api.ApiError;
import app.api.ErrorCode;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import jakarta.validation.Valid;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/** Handlers for organiser sign-up and sign-in. */
@RestController
public class AuthController {

  private final SignupService signupService;
  private final AuthService authService;

  public AuthController(SignupService signupService, AuthService authService) {
    this.signupService = signupService;
    this.authService = authService;
  }

  /**
   * Create an organiser account; stores password as BCrypt hash; rejects already-registered email
   * and invalid fields.
   */
  @Operation(
      operationId = "post_auth_signup",
      summary =
          "Create an organiser account; stores password as BCrypt hash; rejects"
              + " already-registered email and invalid fields.")
  @ApiResponse(
      responseCode = "400",
      description = "The email or password does not meet the stated requirements",
      content = @Content(schema = @Schema(implementation = ApiError.class)))
  @ApiResponse(
      responseCode = "409",
      description = "An account already exists for this email",
      content = @Content(schema = @Schema(implementation = ApiError.class)))
  @PostMapping("/auth/signup")
  public SignupResponse postAuthSignup(@Valid @RequestBody SignupRequest body) {
    return signupService.signUp(body);
  }

  /**
   * Sign in; returns an opaque session token in the body on success, a generic failure otherwise so
   * a failed attempt cannot reveal whether the email is registered.
   */
  @Operation(
      operationId = "post_auth_login",
      summary =
          "Sign in; returns opaque session token in body on success, generic failure otherwise.")
  @ApiResponse(
      responseCode = "400",
      description = "The email or password field is missing",
      content = @Content(schema = @Schema(implementation = ApiError.class)))
  @ApiResponse(
      responseCode = "401",
      description = "The email and password do not match an account",
      content = @Content(schema = @Schema(implementation = ApiError.class)))
  @PostMapping("/auth/login")
  public LoginResponse postAuthLogin(@Valid @RequestBody LoginRequest body) {
    return authService.login(body);
  }

  @ExceptionHandler(EmailAlreadyRegisteredException.class)
  public ResponseEntity<ApiError> handleEmailAlreadyRegistered() {
    return ResponseEntity.status(ErrorCode.EMAIL_ALREADY_REGISTERED.getStatus())
        .body(new ApiError(ErrorCode.EMAIL_ALREADY_REGISTERED));
  }

  @ExceptionHandler(InvalidCredentialsException.class)
  public ResponseEntity<ApiError> handleInvalidCredentials() {
    return ResponseEntity.status(ErrorCode.INVALID_CREDENTIALS.getStatus())
        .body(new ApiError(ErrorCode.INVALID_CREDENTIALS));
  }

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ApiError> handleValidationFailed(MethodArgumentNotValidException ex) {
    Map<String, String> fieldErrors = new LinkedHashMap<>();
    for (FieldError fieldError : ex.getBindingResult().getFieldErrors()) {
      fieldErrors.put(fieldError.getField(), fieldError.getDefaultMessage());
    }
    return ResponseEntity.status(ErrorCode.VALIDATION_FAILED.getStatus())
        .body(new ApiError(ErrorCode.VALIDATION_FAILED, fieldErrors));
  }
}
