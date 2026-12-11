package app.api2;

import app.Stubs;
import io.swagger.v3.oas.annotations.Operation;
import java.util.Map;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Handlers for RSVP REST API.
 *
 * <p>Spring Boot service exposing auth, event, dashboard, guest-list, public RSVP and cancellation
 * endpoints; enforces ownership, capacity and duplicate rules transactionally; issues and revokes
 * opaque session tokens; triggers confirmation and reset emails.
 *
 * <p>Every handler is a stub returning a placeholder. The shape comes from the approved API spec;
 * the behaviour does not exist yet.
 */
@RestController
public class Api2Controller {

  /**
   * Record a guest RSVP; enforces capacity and duplicate email per event, then sends confirmation
   * email with cancellation link.
   */
  @Operation(
      operationId = "post_public__events_by_token_rsvps",
      summary =
          "Record a guest RSVP; enforces capacity and duplicate email per event, then sends confirmation email with cancellation link.")
  @PostMapping("/public/events/{token}/rsvps")
  public Map<String, String> postPublicEventsByTokenRsvps(@PathVariable("token") String token) {
    return Stubs.notImplemented("POST /public/events/{token}/rsvps");
  }

  /**
   * Cancel an active RSVP by its token, freeing the spot; already-cancelled or invalid tokens
   * change nothing.
   */
  @Operation(
      operationId = "post_public__rsvps_cancel_by_canceltoken",
      summary =
          "Cancel an active RSVP by its token, freeing the spot; already-cancelled or invalid tokens change nothing.")
  @PostMapping("/public/rsvps/cancel/{cancelToken}")
  public Map<String, String> postPublicRsvpsCancelByCanceltoken(
      @PathVariable("cancelToken") String cancelToken) {
    return Stubs.notImplemented("POST /public/rsvps/cancel/{cancelToken}");
  }
}
