package app.auth;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import app.model.Organiser;
import app.model.OrganiserRepository;
import app.model.Session;
import app.model.SessionRepository;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

  @Mock private OrganiserRepository organiserRepository;
  @Mock private SessionRepository sessionRepository;
  @Mock private PasswordEncoder passwordEncoder;

  private AuthService authService;

  @BeforeEach
  void setUp() {
    when(passwordEncoder.encode(anyString())).thenReturn("dummy-hash");
    authService = new AuthService(organiserRepository, sessionRepository, passwordEncoder);
  }

  @Test
  void testAc004SignsInWithCorrectCredentialsAndReturnsSessionToken() {
    Organiser organiser = new Organiser();
    organiser.setId("organiser-id-1");
    organiser.setEmail("alice.organiser@example.com");
    organiser.setPasswordHash("stored-hash");
    when(organiserRepository.findByEmailIgnoreCase("alice.organiser@example.com"))
        .thenReturn(Optional.of(organiser));
    when(passwordEncoder.matches("StrongPass!23", "stored-hash")).thenReturn(true);
    when(sessionRepository.save(any(Session.class)))
        .thenAnswer(invocation -> invocation.getArgument(0));

    LoginResponse response =
        authService.login(new LoginRequest("alice.organiser@example.com", "StrongPass!23"));

    assertThat(response.sessionToken()).isNotBlank();

    ArgumentCaptor<Session> captor = ArgumentCaptor.forClass(Session.class);
    verify(sessionRepository).save(captor.capture());
    assertThat(captor.getValue().getOrganiser()).isEqualTo(organiser);
    assertThat(captor.getValue().getToken()).isEqualTo(response.sessionToken());
  }

  @Test
  void testAc005RejectsWrongPasswordWithoutCreatingASession() {
    Organiser organiser = new Organiser();
    organiser.setId("organiser-id-3");
    organiser.setEmail("carol.organiser@example.com");
    organiser.setPasswordHash("stored-hash");
    when(organiserRepository.findByEmailIgnoreCase("carol.organiser@example.com"))
        .thenReturn(Optional.of(organiser));
    when(passwordEncoder.matches("WrongPass!99", "stored-hash")).thenReturn(false);

    assertThatThrownBy(() ->
            authService.login(new LoginRequest("carol.organiser@example.com", "WrongPass!99")))
        .isInstanceOf(InvalidCredentialsException.class);

    verify(sessionRepository, never()).save(any(Session.class));
  }

  @Test
  void testAc005RejectsUnregisteredEmailWithTheSameExceptionAsAWrongPassword() {
    when(organiserRepository.findByEmailIgnoreCase("dave.unregistered@example.com"))
        .thenReturn(Optional.empty());
    when(passwordEncoder.matches(anyString(), anyString())).thenReturn(false);

    assertThatThrownBy(() ->
            authService.login(new LoginRequest("dave.unregistered@example.com", "AnyPass!123")))
        .isInstanceOf(InvalidCredentialsException.class);

    verify(sessionRepository, never()).save(any(Session.class));
  }
}
