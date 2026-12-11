package app.auth;

/**
 * Thrown when sign-in is attempted with an email and password that do not match an account.
 *
 * <p>Carries no detail about which part failed (unknown email vs wrong password), so the generic
 * message it produces cannot be used to discover whether an email is registered.
 */
public class InvalidCredentialsException extends RuntimeException {

  public InvalidCredentialsException() {
    super("Incorrect email or password");
  }
}
