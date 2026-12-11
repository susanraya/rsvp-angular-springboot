package app.api;

import org.springframework.http.HttpStatus;

/**
 * Every error an endpoint can return, with the HTTP status it is reported as and a short message.
 */
public enum ErrorCode {

  /** POST /auth/signup: the submitted email already has an organiser account. */
  EMAIL_ALREADY_REGISTERED(HttpStatus.CONFLICT, "This email is already registered"),

  /** POST /auth/signup: the submitted email or password fails the stated requirements. */
  VALIDATION_FAILED(HttpStatus.BAD_REQUEST, "One or more fields need correcting"),

  /**
   * POST /auth/login: the submitted email and password do not match an account; deliberately does
   * not reveal whether the email is registered.
   */
  INVALID_CREDENTIALS(HttpStatus.UNAUTHORIZED, "Incorrect email or password");

  private final HttpStatus status;
  private final String message;

  ErrorCode(HttpStatus status, String message) {
    this.status = status;
    this.message = message;
  }

  public HttpStatus getStatus() {
    return status;
  }

  public String getMessage() {
    return message;
  }
}
