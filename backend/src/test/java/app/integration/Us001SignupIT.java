package app.integration;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

/**
 * Integration tests for US-001 organiser sign-up: POST /auth/signup, exercised end to end through
 * MockMvc, with POST /auth/login used to prove the password was hashed and stored correctly.
 */
@SpringBootTest
@AutoConfigureMockMvc
class Us001SignupIT {

  @Autowired private MockMvc mockMvc;

  @Test
  void testTc017SignUpWithValidEmailAndPasswordCreatesAccount() throws Exception {
    String email = "alice.organiser@example.com";
    String pw = "Alice#Pass2026";
    String signupJson = "{\"email\":\"" + email + "\",\"password\":\"" + pw + "\"}";

    mockMvc
        .perform(post("/auth/signup").contentType(MediaType.APPLICATION_JSON).content(signupJson))
        .andExpect(status().is2xxSuccessful())
        .andExpect(content().string(not(containsString(pw))));

    String loginJson = "{\"email\":\"" + email + "\",\"password\":\"" + pw + "\"}";

    mockMvc
        .perform(post("/auth/login").contentType(MediaType.APPLICATION_JSON).content(loginJson))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.token").exists());
  }

  @Test
  void testTc019SignUpWithAlreadyRegisteredEmailIsRejectedWithoutDuplicatingTheAccount()
      throws Exception {
    String email = "carol.organiser@example.com";
    String originalPassword = "Existing#2026";
    String newPasswordAttempt = "NewPass!2027";

    String originalSignupJson =
        "{\"email\":\"" + email + "\",\"password\":\"" + originalPassword + "\"}";
    mockMvc
        .perform(
            post("/auth/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content(originalSignupJson))
        .andExpect(status().is2xxSuccessful());

    String duplicateSignupJson =
        "{\"email\":\"" + email + "\",\"password\":\"" + newPasswordAttempt + "\"}";
    mockMvc
        .perform(
            post("/auth/signup")
                .contentType(MediaType.APPLICATION_JSON)
                .content(duplicateSignupJson))
        .andExpect(status().isConflict())
        .andExpect(jsonPath("$.message").exists());

    String originalLoginJson =
        "{\"email\":\"" + email + "\",\"password\":\"" + originalPassword + "\"}";
    mockMvc
        .perform(
            post("/auth/login").contentType(MediaType.APPLICATION_JSON).content(originalLoginJson))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.token").exists());
  }

  @Test
  void testTc021SignUpWithInvalidEmailFormatIsRejected() throws Exception {
    String email = "not-an-email";
    String pw = "ValidPass#2026";
    String signupJson = "{\"email\":\"" + email + "\",\"password\":\"" + pw + "\"}";

    mockMvc
        .perform(post("/auth/signup").contentType(MediaType.APPLICATION_JSON).content(signupJson))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.fieldErrors.email").exists());
  }

  @Test
  void testTc022SignUpWithAPasswordThatFailsTheStatedRequirementsIsRejected() throws Exception {
    String email = "erin.organiser@example.com";
    String pw = "1234";
    String signupJson = "{\"email\":\"" + email + "\",\"password\":\"" + pw + "\"}";

    mockMvc
        .perform(post("/auth/signup").contentType(MediaType.APPLICATION_JSON).content(signupJson))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.fieldErrors.password").exists());
  }
}
