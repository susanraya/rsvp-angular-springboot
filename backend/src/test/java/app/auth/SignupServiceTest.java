package app.auth;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import app.model.Organiser;
import app.model.OrganiserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class SignupServiceTest {

  @Mock private OrganiserRepository organiserRepository;
  @Mock private PasswordEncoder passwordEncoder;

  private SignupService signupService;

  @BeforeEach
  void setUp() {
    signupService = new SignupService(organiserRepository, passwordEncoder);
  }

  @Test
  void testAc001CreatesAccountWithHashedPassword() {
    String rawPassword = "StrongPass!2026";
    String hash = "bcrypt-hash-value";
    when(organiserRepository.existsByEmailIgnoreCase("alice.organiser@example.com"))
        .thenReturn(false);
    when(passwordEncoder.encode(rawPassword)).thenReturn(hash);
    when(organiserRepository.save(any(Organiser.class)))
        .thenAnswer(invocation -> invocation.getArgument(0));

    SignupResponse response =
        signupService.signUp(new SignupRequest("alice.organiser@example.com", rawPassword));

    assertThat(response.email()).isEqualTo("alice.organiser@example.com");
    assertThat(response.organiserId()).isNotBlank();

    ArgumentCaptor<Organiser> captor = ArgumentCaptor.forClass(Organiser.class);
    verify(organiserRepository).save(captor.capture());
    Organiser saved = captor.getValue();
    assertThat(saved.getPasswordHash()).isEqualTo(hash);
    assertThat(saved.getPasswordHash()).isNotEqualTo(rawPassword);
  }

  @Test
  void testAc002RejectsDuplicateEmailWithoutSaving() {
    when(organiserRepository.existsByEmailIgnoreCase("carol.organiser@example.com"))
        .thenReturn(true);

    assertThatThrownBy(() ->
            signupService.signUp(new SignupRequest("carol.organiser@example.com", "NewPass!2027")))
        .isInstanceOf(EmailAlreadyRegisteredException.class);
  }
}
