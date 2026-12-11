package app.auth;

/**
 * The body of a successful POST /auth/login.
 *
 * @param sessionToken the opaque session token the organiser must send on later requests
 */
public record LoginResponse(String sessionToken) {}
