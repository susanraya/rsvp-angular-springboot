package app.auth;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import java.util.Set;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class AuthControllerTest {

  @Mock private SignupService signupService;
  @Mock private AuthService authService;

  private final Validator validator = Validation.buildDefaultValidatorFactory().getValidator();

  @Test
  void testAc001ReturnsCreatedAccountResponse() {
    SignupRequest request = new SignupRequest("alice.organiser@example.com", "StrongPass!2026");
    when(signupService.signUp(any(SignupRequest.class)))
        .thenReturn(new SignupResponse("organiser-id-1", "alice.organiser@example.com"));

    AuthController controller = new AuthController(signupService, authService);
    SignupResponse response = controller.postAuthSignup(request);

    assertThat(response.email()).isEqualTo("alice.organiser@example.com");
    assertThat(response.organiserId()).isEqualTo("organiser-id-1");
  }

  @Test
  void testAc002PropagatesDuplicateEmailException() {
    SignupRequest request = new SignupRequest("carol.organiser@example.com", "NewPass!2027");
    when(signupService.signUp(any(SignupRequest.class)))
        .thenThrow(new EmailAlreadyRegisteredException("carol.organiser@example.com"));

    AuthController controller = new AuthController(signupService, authService);

    org.junit.jupiter.api.Assertions.assertThrows(
        EmailAlreadyRegisteredException.class, () -> controller.postAuthSignup(request));
  }

  @Test
  void testAc004ReturnsSessionTokenOnSuccessfulLogin() {
    LoginRequest request = new LoginRequest("alice.organiser@example.com", "StrongPass!23");
    when(authService.login(any(LoginRequest.class))).thenReturn(new LoginResponse("tok-123"));

    AuthController controller = new AuthController(signupService, authService);
    LoginResponse response = controller.postAuthLogin(request);

    assertThat(response.sessionToken()).isEqualTo("tok-123");
  }

  @Test
  void testAc005PropagatesInvalidCredentialsException() {
    LoginRequest request = new LoginRequest("carol.organiser@example.com", "WrongPass!99");
    when(authService.login(any(LoginRequest.class))).thenThrow(new InvalidCredentialsException());

    AuthController controller = new AuthController(signupService, authService);

    org.junit.jupiter.api.Assertions.assertThrows(
        InvalidCredentialsException.class, () -> controller.postAuthLogin(request));
  }

  @Test
  void testAc005RejectsLoginWithMissingPassword() {
    LoginRequest request = new LoginRequest("grace.organiser@example.com", "");

    Set<ConstraintViolation<LoginRequest>> violations = validator.validate(request);

    assertThat(violations)
        .anyMatch(violation -> violation.getPropertyPath().toString().equals("password"));
  }

  @Test
  void testAc005RejectsLoginWithMissingEmail() {
    LoginRequest request = new LoginRequest("", "HenryPass!34");

    Set<ConstraintViolation<LoginRequest>> violations = validator.validate(request);

    assertThat(violations)
        .anyMatch(violation -> violation.getPropertyPath().toString().equals("email"));
  }

  @Test
  void testAc003RejectsInvalidEmailFormat() {
    SignupRequest request = new SignupRequest("not-an-email", "Valid$Pass2026");

    Set<ConstraintViolation<SignupRequest>> violations = validator.validate(request);

    assertThat(violations)
        .anyMatch(violation -> violation.getPropertyPath().toString().equals("email"));
  }

  @Test
  void testAc003RejectsTooShortPassword() {
    SignupRequest request = new SignupRequest("erin.organiser@example.com", "1234");

    Set<ConstraintViolation<SignupRequest>> violations = validator.validate(request);

    assertThat(violations)
        .anyMatch(violation -> violation.getPropertyPath().toString().equals("password"));
  }
}
