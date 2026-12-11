package app.api;

import app.Stubs;
import io.swagger.v3.oas.annotations.Operation;
import java.util.Map;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Handlers for API.
 *
 * <p>Endpoints the approved API spec declares without naming a component that owns them.
 *
 * <p>Every handler is a stub returning a placeholder. The shape comes from the approved API spec;
 * the behaviour does not exist yet.
 */
@RestController
public class ApiController {

  /** Sign in; returns opaque session token in body on success, generic failure otherwise. */
  @Operation(
      operationId = "post_auth_login",
      summary =
          "Sign in; returns opaque session token in body on success, generic failure otherwise.")
  @PostMapping("/auth/login")
  public Map<String, String> postAuthLogin() {
    return Stubs.notImplemented("POST /auth/login");
  }

  /** Revoke the current session token so organiser pages require sign-in again. */
  @Operation(
      operationId = "post_auth_logout",
      summary = "Revoke the current session token so organiser pages require sign-in again.")
  @PostMapping("/auth/logout")
  public Map<String, String> postAuthLogout() {
    return Stubs.notImplemented("POST /auth/logout");
  }

  /**
   * Send a time-limited reset email if the account exists; always returns the same confirmation (no
   * email enumeration).
   */
  @Operation(
      operationId = "post_auth_password_reset_request",
      summary =
          "Send a time-limited reset email if the account exists; always returns the same confirmation (no email enumeration).")
  @PostMapping("/auth/password-reset/request")
  public Map<String, String> postAuthPasswordResetRequest() {
    return Stubs.notImplemented("POST /auth/password-reset/request");
  }

  /**
   * Set a new password from a valid, unused, unexpired reset token; updates hash and revokes
   * existing sessions.
   */
  @Operation(
      operationId = "post_auth_password_reset_confirm",
      summary =
          "Set a new password from a valid, unused, unexpired reset token; updates hash and revokes existing sessions.")
  @PostMapping("/auth/password-reset/confirm")
  public Map<String, String> postAuthPasswordResetConfirm() {
    return Stubs.notImplemented("POST /auth/password-reset/confirm");
  }

  /** Create an event owned by the organiser; generates a unique public RSVP link. */
  @Operation(
      operationId = "post_events",
      summary = "Create an event owned by the organiser; generates a unique public RSVP link.")
  @PostMapping("/events")
  public Map<String, String> postEvents() {
    return Stubs.notImplemented("POST /events");
  }

  /** List only the signed-in organiser's events with confirmed count and maximum. */
  @Operation(
      operationId = "get_events",
      summary = "List only the signed-in organiser's events with confirmed count and maximum.")
  @GetMapping("/events")
  public Map<String, String> getEvents() {
    return Stubs.notImplemented("GET /events");
  }

  /**
   * Edit an owned event; warns when the new maximum is below the current confirmed count; refuses
   * non-owners.
   */
  @Operation(
      operationId = "put_events_by_id",
      summary =
          "Edit an owned event; warns when the new maximum is below the current confirmed count; refuses non-owners.")
  @PutMapping("/events/{id}")
  public Map<String, String> putEventsById(@PathVariable("id") String id) {
    return Stubs.notImplemented("PUT /events/{id}");
  }

  /** Delete an owned event with its guest list and public link; refuses non-owners. */
  @Operation(
      operationId = "delete_events_by_id",
      summary = "Delete an owned event with its guest list and public link; refuses non-owners.")
  @DeleteMapping("/events/{id}")
  public Map<String, String> deleteEventsById(@PathVariable("id") String id) {
    return Stubs.notImplemented("DELETE /events/{id}");
  }

  /**
   * View an owned event's confirmed guest list with names, emails and total count; refuses
   * non-owners.
   */
  @Operation(
      operationId = "get_events_by_id_guests",
      summary =
          "View an owned event's confirmed guest list with names, emails and total count; refuses non-owners.")
  @GetMapping("/events/{id}/guests")
  public Map<String, String> getEventsByIdGuests(@PathVariable("id") String id) {
    return Stubs.notImplemented("GET /events/{id}/guests");
  }

  /**
   * Remove a guest from an owned event; count drops and the freed spot becomes first-come
   * available; refuses non-owners.
   */
  @Operation(
      operationId = "delete_events_by_id_guests_by_rsvpid",
      summary =
          "Remove a guest from an owned event; count drops and the freed spot becomes first-come available; refuses non-owners.")
  @DeleteMapping("/events/{id}/guests/{rsvpId}")
  public Map<String, String> deleteEventsByIdGuestsByRsvpid(
      @PathVariable("id") String id, @PathVariable("rsvpId") String rsvpId) {
    return Stubs.notImplemented("DELETE /events/{id}/guests/{rsvpId}");
  }

  /**
   * Download the owned event's confirmed guest list as CSV (header only when empty); refuses
   * non-owners.
   */
  @Operation(
      operationId = "get_events_by_id_guests_export",
      summary =
          "Download the owned event's confirmed guest list as CSV (header only when empty); refuses non-owners.")
  @GetMapping("/events/{id}/guests/export")
  public Map<String, String> getEventsByIdGuestsExport(@PathVariable("id") String id) {
    return Stubs.notImplemented("GET /events/{id}/guests/export");
  }

  /** Public event summary for the RSVP page; 404/gone for a deleted event. */
  @Operation(
      operationId = "get_public__events_by_token",
      summary = "Public event summary for the RSVP page; 404/gone for a deleted event.")
  @GetMapping("/public/events/{token}")
  public Map<String, String> getPublicEventsByToken(@PathVariable("token") String token) {
    return Stubs.notImplemented("GET /public/events/{token}");
  }
}
