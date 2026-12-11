package app.auth;

/**
 * The body of a successful POST /auth/signup.
 *
 * @param organiserId the id of the newly created organiser account
 * @param email the email the account was created with
 */
public record SignupResponse(String organiserId, String email) {}
