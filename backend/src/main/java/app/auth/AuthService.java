package app.auth;

import app.model.Organiser;
import app.model.OrganiserRepository;
import app.model.Session;
import app.model.SessionRepository;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Signs organisers in: checks the submitted email and password against the organisers table and, on
 * a match, issues an opaque session token. A failure (unknown email or wrong password) always
 * throws the same {@link InvalidCredentialsException}, so a caller cannot tell the two apart.
 */
@Service
public class AuthService {

  private static final long SESSION_LIFETIME_HOURS = 24;

  private final OrganiserRepository organiserRepository;
  private final SessionRepository sessionRepository;
  private final PasswordEncoder passwordEncoder;

  /**
   * A hash of no real password, compared against when the email is unknown, so that a lookup for an
   * unregistered email takes about as long as one for a registered email with the wrong password.
   */
  private final String dummyHash;

  public AuthService(
      OrganiserRepository organiserRepository,
      SessionRepository sessionRepository,
      PasswordEncoder passwordEncoder) {
    this.organiserRepository = organiserRepository;
    this.sessionRepository = sessionRepository;
    this.passwordEncoder = passwordEncoder;
    this.dummyHash = passwordEncoder.encode(UUID.randomUUID().toString());
  }

  /**
   * Signs the organiser in.
   *
   * @throws InvalidCredentialsException when the email and password do not match an account
   */
  @Transactional
  public LoginResponse login(LoginRequest body) {
    String normalisedEmail = body.email().trim().toLowerCase();
    Optional<Organiser> organiser = organiserRepository.findByEmailIgnoreCase(normalisedEmail);
    String hashToCheck = organiser.map(Organiser::getPasswordHash).orElse(dummyHash);
    boolean passwordMatches = passwordEncoder.matches(body.password(), hashToCheck);

    if (organiser.isEmpty() || !passwordMatches) {
      throw new InvalidCredentialsException();
    }

    LocalDateTime now = LocalDateTime.now();
    Session session = new Session();
    session.setToken(UUID.randomUUID().toString());
    session.setOrganiser(organiser.get());
    session.setCreatedAt(now);
    session.setLastActiveAt(now);
    session.setExpiresAt(now.plusHours(SESSION_LIFETIME_HOURS));
    sessionRepository.save(session);

    return new LoginResponse(session.getToken());
  }
}
