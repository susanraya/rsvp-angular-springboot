package app.auth;

/** Thrown when sign-up is attempted for an email that already has an organiser account. */
public class EmailAlreadyRegisteredException extends RuntimeException {

  public EmailAlreadyRegisteredException(String email) {
    super("An account already exists for " + email);
  }
}
