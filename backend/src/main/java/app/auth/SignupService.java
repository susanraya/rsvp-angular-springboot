package app.auth;

import app.model.Organiser;
import app.model.OrganiserRepository;
import java.time.LocalDateTime;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Creates organiser accounts: hashes the submitted password with BCrypt and rejects an email that
 * already has an account.
 */
@Service
public class SignupService {

  private final OrganiserRepository organiserRepository;
  private final PasswordEncoder passwordEncoder;

  public SignupService(OrganiserRepository organiserRepository, PasswordEncoder passwordEncoder) {
    this.organiserRepository = organiserRepository;
    this.passwordEncoder = passwordEncoder;
  }

  /**
   * Creates an organiser account for the given email and password.
   *
   * @throws EmailAlreadyRegisteredException when an account already exists for this email
   */
  @Transactional
  public SignupResponse signUp(SignupRequest body) {
    String normalisedEmail = body.email().trim().toLowerCase();
    if (organiserRepository.existsByEmailIgnoreCase(normalisedEmail)) {
      throw new EmailAlreadyRegisteredException(normalisedEmail);
    }

    Organiser organiser = new Organiser();
    organiser.setId(UUID.randomUUID().toString());
    organiser.setEmail(normalisedEmail);
    organiser.setPasswordHash(passwordEncoder.encode(body.password()));
    organiser.setCreatedAt(LocalDateTime.now());

    Organiser saved = organiserRepository.save(organiser);
    return new SignupResponse(saved.getId(), saved.getEmail());
  }
}
